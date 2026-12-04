package com.wodexplorer2.backend.repository;

import com.wodexplorer2.backend.entity.WodVersionItem;
import java.util.Collection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface WodVersionItemRepository
        extends JpaRepository<WodVersionItem, Long> {

    List<WodVersionItem> findByWodVersionIdOrderByPositionAsc(Long wodVersionId);

    @Query("""
        select item from WodVersionItem item
        join fetch item.exercise
        where item.wodVersion.id in :wodVersionIds
        order by item.wodVersion.id asc, item.position asc
        """)
    List<WodVersionItem> findByWodVersionIdInWithExerciseOrderByWodVersionIdAscPositionAsc(
        Collection<Long> wodVersionIds);
}
