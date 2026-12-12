package com.wodexplorer2.backend;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.wodexplorer2.backend.dto.WodCompositionItemRequest;
import com.wodexplorer2.backend.dto.WodDefinitionRequest;
import com.wodexplorer2.backend.entity.Exercise;
import com.wodexplorer2.backend.entity.User;
import com.wodexplorer2.backend.entity.Wod;
import com.wodexplorer2.backend.entity.WodOrigin;
import com.wodexplorer2.backend.entity.WodPrescriptionVariant;
import com.wodexplorer2.backend.entity.WodType;
import com.wodexplorer2.backend.entity.WodVersion;
import com.wodexplorer2.backend.entity.WodVersionItem;
import com.wodexplorer2.backend.entity.WodItemPrescription;
import com.wodexplorer2.backend.entity.WodProgressionRule;
import com.wodexplorer2.backend.entity.WodTimeExtension;
import com.wodexplorer2.backend.exception.InvalidWodDefinitionException;
import com.wodexplorer2.backend.repository.ExerciseRepository;
import com.wodexplorer2.backend.repository.WodRepository;
import com.wodexplorer2.backend.repository.WodVersionItemRepository;
import com.wodexplorer2.backend.repository.WodVersionRepository;
import com.wodexplorer2.backend.repository.WodItemPrescriptionRepository;
import com.wodexplorer2.backend.repository.WodProgressionRuleRepository;
import com.wodexplorer2.backend.repository.WodTimeExtensionRepository;
import com.wodexplorer2.backend.service.CurrentUserService;
import com.wodexplorer2.backend.service.WodAggregateService;
import com.wodexplorer2.backend.service.WodService;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class WodAggregateServiceTest {

  @Mock
  private WodService wodService;

  @Mock
  private WodRepository wodRepository;

  @Mock
  private WodVersionRepository wodVersionRepository;

  @Mock
  private WodVersionItemRepository wodVersionItemRepository;

  @Mock
  private WodItemPrescriptionRepository wodItemPrescriptionRepository;

  @Mock
  private WodProgressionRuleRepository wodProgressionRuleRepository;

  @Mock
  private WodTimeExtensionRepository wodTimeExtensionRepository;

  @Mock
  private ExerciseRepository exerciseRepository;

  @Mock
  private CurrentUserService currentUserService;

  private WodAggregateService aggregateService;

  @BeforeEach
  void setUp() {
    aggregateService = new WodAggregateService(
        wodService,
        wodRepository,
        wodVersionRepository,
        wodVersionItemRepository,
        wodItemPrescriptionRepository,
        wodProgressionRuleRepository,
        wodTimeExtensionRepository,
        exerciseRepository,
        currentUserService);
  }

  @Test
  void createsOrderedCompositionAndAllowsRepeatedExercise() {
    User owner = user(7L);
    Exercise exercise = mock(Exercise.class);
    when(currentUserService.require()).thenReturn(owner);
    when(exerciseRepository.findByIdAndActiveTrue(11L)).thenReturn(Optional.of(exercise));
    when(wodRepository.save(any(Wod.class))).thenAnswer(invocation -> invocation.getArgument(0));
    when(wodVersionRepository.findTopByWodIdOrderByVersionNumberDesc(null))
        .thenReturn(Optional.empty());
    when(wodVersionRepository.save(any(WodVersion.class)))
        .thenAnswer(invocation -> invocation.getArgument(0));
    when(wodVersionItemRepository.findByWodVersionIdOrderByPositionAsc(null))
        .thenReturn(List.of());

    WodDefinitionRequest request = definition(
        item(11L, 10, null, null, null),
        item(11L, 5, null, null, null));

    aggregateService.create(request);

    ArgumentCaptor<List<WodVersionItem>> captor = ArgumentCaptor.forClass(List.class);
    verify(wodVersionItemRepository).saveAll(captor.capture());
    List<WodVersionItem> items = captor.getValue();
    assertEquals(2, items.size());
    assertEquals(1, items.get(0).getPosition());
    assertEquals(2, items.get(1).getPosition());
    assertEquals(exercise, items.get(0).getExercise());
    assertEquals(exercise, items.get(1).getExercise());
  }

  @Test
  void rejectsEmptyCompositionBeforePersistence() {
    WodDefinitionRequest request = new WodDefinitionRequest(
        "Vacío",
        WodType.FOR_TIME,
        null,
        null,
        null,
        List.of(), null, null);

    assertThrows(InvalidWodDefinitionException.class, () -> aggregateService.create(request));
  }

  @Test
  void rejectsMissingOrInactiveExerciseBeforeCreatingWod() {
    when(exerciseRepository.findByIdAndActiveTrue(99L)).thenReturn(Optional.empty());
    WodDefinitionRequest request = definition(
        item(99L, null, BigDecimal.ONE, null, null));

    assertThrows(RuntimeException.class, () -> aggregateService.create(request));
  }

  @Test
  void updateCreatesNextVersionInsteadOfEditingPreviousVersion() {
    User owner = user(7L);
    Wod wod = new Wod(owner, "Anterior", WodOrigin.PERSONAL);
    WodVersion previous = new WodVersion(wod, 3, WodType.FOR_TIME, null, null);
    Exercise exercise = mock(Exercise.class);
    when(wodService.requireOwnedPersonal(4L)).thenReturn(wod);
    when(exerciseRepository.findByIdAndActiveTrue(11L)).thenReturn(Optional.of(exercise));
    when(wodRepository.save(any(Wod.class))).thenAnswer(invocation -> invocation.getArgument(0));
    when(wodVersionRepository.findTopByWodIdOrderByVersionNumberDesc(null))
        .thenReturn(Optional.of(previous));
    when(wodVersionRepository.save(any(WodVersion.class)))
        .thenAnswer(invocation -> invocation.getArgument(0));
    when(wodVersionItemRepository.findByWodVersionIdOrderByPositionAsc(null))
        .thenReturn(List.of());

    aggregateService.update(4L, definition(
        item(11L, 12, null, null, null)));

    ArgumentCaptor<WodVersion> captor = ArgumentCaptor.forClass(WodVersion.class);
    verify(wodVersionRepository).save(captor.capture());
    assertEquals(4, captor.getValue().getVersionNumber());
    assertEquals("Nuevo", wod.getName());
  }

  @Test
  void savesTrimmedNotesAndReturnsThemInTheVersion() {
    stubCreate();

    var response = aggregateService.create(definitionWithNotes(
        "  Escala a 40/30 kg  ", item(11L, 10, null, null, null)));

    ArgumentCaptor<WodVersion> captor = ArgumentCaptor.forClass(WodVersion.class);
    verify(wodVersionRepository).save(captor.capture());
    assertEquals("Escala a 40/30 kg", captor.getValue().getNotes());
    assertEquals("Escala a 40/30 kg", response.version().notes());
  }

  @ParameterizedTest
  @NullAndEmptySource
  @ValueSource(strings = {"   ", "\t\n"})
  void savesMissingEmptyOrBlankNotesAsNull(String notes) {
    stubCreate();

    var response = aggregateService.create(definitionWithNotes(
        notes, item(11L, 10, null, null, null)));

    ArgumentCaptor<WodVersion> captor = ArgumentCaptor.forClass(WodVersion.class);
    verify(wodVersionRepository).save(captor.capture());
    assertNull(captor.getValue().getNotes());
    assertNull(response.version().notes());
  }

  @Test
  void updatingNotesCreatesNextVersionAndKeepsPreviousNotes() {
    User owner = user(7L);
    Wod wod = new Wod(owner, "Anterior", WodOrigin.PERSONAL);
    WodVersion previous = new WodVersion(wod, 3, WodType.FOR_TIME, null, null, "Antigua");
    Exercise exercise = mock(Exercise.class);
    when(wodService.requireOwnedPersonal(4L)).thenReturn(wod);
    when(exerciseRepository.findByIdAndActiveTrue(11L)).thenReturn(Optional.of(exercise));
    when(wodRepository.save(any(Wod.class))).thenAnswer(invocation -> invocation.getArgument(0));
    when(wodVersionRepository.findTopByWodIdOrderByVersionNumberDesc(null))
        .thenReturn(Optional.of(previous));
    when(wodVersionRepository.save(any(WodVersion.class)))
        .thenAnswer(invocation -> invocation.getArgument(0));
    when(wodVersionItemRepository.findByWodVersionIdOrderByPositionAsc(null))
        .thenReturn(List.of());

    aggregateService.update(4L, definitionWithNotes(
        "Nueva", item(11L, 12, null, null, null)));

    ArgumentCaptor<WodVersion> captor = ArgumentCaptor.forClass(WodVersion.class);
    verify(wodVersionRepository).save(captor.capture());
    assertEquals(4, captor.getValue().getVersionNumber());
    assertEquals("Nueva", captor.getValue().getNotes());
    assertEquals("Antigua", previous.getNotes());
  }

  @Test
  void archiveDelegatesToExistingOwnershipPolicy() {
    aggregateService.archive(4L);

    verify(wodService).archive(4L);
  }

  @Test
  void findsVisibleWodsWithBatchQueriesAndPreservesAggregateDetails() {
    Wod firstWod = wod(1L, "Primero");
    Wod secondWod = wod(2L, "Segundo");
    WodVersion firstVersion = version(101L, firstWod, 2);
    WodVersion secondVersion = version(202L, secondWod, 1);
    WodVersionItem firstItem = item(1001L, firstVersion, 1, "Clean");
    WodVersionItem secondItem = item(1002L, firstVersion, 2, "Jerk");
    WodVersionItem thirdItem = item(2001L, secondVersion, 1, "Row");
    WodItemPrescription prescription = mock(WodItemPrescription.class);
    WodProgressionRule progressionRule = mock(WodProgressionRule.class);
    WodTimeExtension timeExtension = mock(WodTimeExtension.class);

    when(wodService.findVisible()).thenReturn(List.of(firstWod, secondWod));
    when(wodVersionRepository.findLatestByWodIdIn(List.of(1L, 2L)))
        .thenReturn(List.of(firstVersion, secondVersion));
    when(wodVersionItemRepository.findByWodVersionIdInWithExerciseOrderByWodVersionIdAscPositionAsc(
            List.of(101L, 202L)))
        .thenReturn(List.of(firstItem, secondItem, thirdItem));
    when(prescription.getWodVersionItemId()).thenReturn(1002L);
    when(prescription.getVariant()).thenReturn(WodPrescriptionVariant.MEN);
    when(prescription.getWeightKg()).thenReturn(BigDecimal.valueOf(40));
    when(wodItemPrescriptionRepository.findByWodVersionItem_IdInOrderByWodVersionItem_IdAscVariantAsc(
            List.of(1001L, 1002L, 2001L)))
        .thenReturn(List.of(prescription));
    when(progressionRule.getWodVersionId()).thenReturn(101L);
    when(progressionRule.getStartReps()).thenReturn(3);
    when(progressionRule.getIncrementReps()).thenReturn(2);
    when(progressionRule.getEveryRounds()).thenReturn(1);
    when(wodProgressionRuleRepository.findByWodVersion_IdIn(List.of(101L, 202L)))
        .thenReturn(List.of(progressionRule));
    when(timeExtension.getWodVersionId()).thenReturn(202L);
    when(timeExtension.getInitialSeconds()).thenReturn(60);
    when(timeExtension.getExtensionSeconds()).thenReturn(30);
    when(timeExtension.getRoundsPerExtension()).thenReturn(2);
    when(wodTimeExtensionRepository.findByWodVersion_IdIn(List.of(101L, 202L)))
        .thenReturn(List.of(timeExtension));

    var responses = aggregateService.findAll();

    assertEquals(2, responses.size());
    assertEquals(2, responses.get(0).version().versionNumber());
    assertEquals(List.of(1, 2), responses.get(0).composition().stream()
        .map(item -> item.position())
        .toList());
    assertEquals(WodPrescriptionVariant.MEN,
        responses.get(0).composition().get(1).prescriptions().getFirst().variant());
    assertEquals(3, responses.get(0).version().progressionRule().startReps());
    assertEquals(null, responses.get(0).version().timeExtension());
    assertEquals(null, responses.get(1).version().progressionRule());
    assertEquals(60, responses.get(1).version().timeExtension().initialSeconds());

    verify(wodVersionRepository, never()).findTopByWodIdOrderByVersionNumberDesc(any());
    verify(wodVersionItemRepository, never()).findByWodVersionIdOrderByPositionAsc(any());
  }

  private void stubCreate() {
    User owner = user(7L);
    Exercise exercise = mock(Exercise.class);
    when(currentUserService.require()).thenReturn(owner);
    when(exerciseRepository.findByIdAndActiveTrue(11L)).thenReturn(Optional.of(exercise));
    when(wodRepository.save(any(Wod.class))).thenAnswer(invocation -> invocation.getArgument(0));
    when(wodVersionRepository.findTopByWodIdOrderByVersionNumberDesc(null))
        .thenReturn(Optional.empty());
    when(wodVersionRepository.save(any(WodVersion.class)))
        .thenAnswer(invocation -> invocation.getArgument(0));
    when(wodVersionItemRepository.findByWodVersionIdOrderByPositionAsc(null))
        .thenReturn(List.of());
  }

  private WodDefinitionRequest definition(WodCompositionItemRequest... items) {
    return definitionWithNotes(null, items);
  }

  private WodDefinitionRequest definitionWithNotes(
      String notes, WodCompositionItemRequest... items) {
    return new WodDefinitionRequest(
        "Nuevo",
        WodType.FOR_TIME,
        null,
        null,
        notes,
        List.of(items), null, null);
  }

  private WodCompositionItemRequest item(
      Long exerciseId,
      Integer reps,
      BigDecimal weightKg,
      BigDecimal distanceM,
      Integer durationSeconds) {
    return new WodCompositionItemRequest(
        exerciseId, reps, weightKg, distanceM, durationSeconds, null, null);
  }

  private User user(Long id) {
    User user = mock(User.class);
    when(user.getId()).thenReturn(id);
    return user;
  }

  private Wod wod(Long id, String name) {
    Wod wod = mock(Wod.class);
    when(wod.getId()).thenReturn(id);
    when(wod.getName()).thenReturn(name);
    when(wod.getOrigin()).thenReturn(WodOrigin.GENERIC);
    return wod;
  }

  private WodVersion version(Long id, Wod wod, int versionNumber) {
    WodVersion version = mock(WodVersion.class);
    when(version.getId()).thenReturn(id);
    when(version.getWod()).thenReturn(wod);
    when(version.getVersionNumber()).thenReturn(versionNumber);
    when(version.getType()).thenReturn(WodType.FOR_TIME);
    return version;
  }

  private WodVersionItem item(Long id, WodVersion version, int position, String exerciseName) {
    Exercise exercise = mock(Exercise.class);
    when(exercise.getId()).thenReturn(id);
    when(exercise.getName()).thenReturn(exerciseName);
    WodVersionItem item = mock(WodVersionItem.class);
    when(item.getId()).thenReturn(id);
    when(item.getWodVersion()).thenReturn(version);
    when(item.getExercise()).thenReturn(exercise);
    when(item.getPosition()).thenReturn(position);
    return item;
  }
}
