package com.portfolio.app.service;

import com.portfolio.app.model.Education;
import com.portfolio.app.model.Experience;
import com.portfolio.app.model.PortfolioSnapshot;
import com.portfolio.app.model.Profile;
import com.portfolio.app.model.Project;
import com.portfolio.app.model.Skill;
import com.portfolio.app.repository.EducationRepository;
import com.portfolio.app.repository.ExperienceRepository;
import com.portfolio.app.repository.ProfileRepository;
import com.portfolio.app.repository.ProjectRepository;
import com.portfolio.app.repository.SkillRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class PortfolioService {

    private final ProfileRepository profileRepository;
    private final SkillRepository skillRepository;
    private final ExperienceRepository experienceRepository;
    private final EducationRepository educationRepository;
    private final ProjectRepository projectRepository;

    public PortfolioService(
            ProfileRepository profileRepository,
            SkillRepository skillRepository,
            ExperienceRepository experienceRepository,
            EducationRepository educationRepository,
            ProjectRepository projectRepository) {
        this.profileRepository = profileRepository;
        this.skillRepository = skillRepository;
        this.experienceRepository = experienceRepository;
        this.educationRepository = educationRepository;
        this.projectRepository = projectRepository;
    }

    public PortfolioSnapshot fetchPortfolio() {
        return PortfolioSnapshot.builder()
                .profile(profileRepository.findAll().stream().findFirst().orElse(null))
                .skills(skillRepository.findAll())
                .experiences(experienceRepository.findAll())
                .education(educationRepository.findAll())
                .projects(projectRepository.findAll())
                .build();
    }

    public Profile getProfile() {
        return profileRepository.findAll().stream().findFirst().orElse(null);
    }

    public List<Skill> getSkills() {
        return skillRepository.findAll();
    }

    public List<Experience> getExperiences() {
        return experienceRepository.findAll();
    }

    public List<Education> getEducation() {
        return educationRepository.findAll();
    }

    public List<Project> getProjects() {
        return projectRepository.findAll();
    }
}

