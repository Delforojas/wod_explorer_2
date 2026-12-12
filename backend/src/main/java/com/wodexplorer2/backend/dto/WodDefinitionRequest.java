package com.wodexplorer2.backend.dto;

import com.wodexplorer2.backend.entity.WodType;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record WodDefinitionRequest(
    @NotBlank @Size(max = 100) String name,
    @NotNull WodType type,
    @Min(1) Integer timeCapSeconds,
    @Min(1) Integer rounds,
    @Size(max = 1000) String notes,
    @NotEmpty List<@Valid WodCompositionItemRequest> items,
    @Valid WodProgressionRuleRequest progressionRule,
    @Valid WodTimeExtensionRequest timeExtension) {
}
