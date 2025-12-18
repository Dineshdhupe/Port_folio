package com.portfolio.app.controller;

import com.portfolio.app.model.Education;
import com.portfolio.app.model.Experience;
import com.portfolio.app.model.PortfolioSnapshot;
import com.portfolio.app.model.Profile;
import com.portfolio.app.model.Project;
import com.portfolio.app.model.Skill;
import com.portfolio.app.service.PortfolioService;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class PortfolioController {

    private final PortfolioService portfolioService;

    public PortfolioController(PortfolioService portfolioService) {
        this.portfolioService = portfolioService;
    }

    @GetMapping("/portfolio")
    public PortfolioSnapshot getPortfolio() {
        return portfolioService.fetchPortfolio();
    }

    @GetMapping("/profile")
    public Profile profile() {
        return portfolioService.getProfile();
    }

    @GetMapping("/skills")
    public List<Skill> skills() {
        return portfolioService.getSkills();
    }

    @GetMapping("/experiences")
    public List<Experience> experiences() {
        return portfolioService.getExperiences();
    }

    @GetMapping("/education")
    public List<Education> education() {
        return portfolioService.getEducation();
    }

    @GetMapping("/projects")
    public List<Project> projects() {
        return portfolioService.getProjects();
    }
}

