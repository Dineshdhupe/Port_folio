package com.portfolio.app.model;

import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PortfolioSnapshot {
    private Profile profile;
    private List<Skill> skills;
    private List<Experience> experiences;
    private List<Education> education;
    private List<Project> projects;
}

