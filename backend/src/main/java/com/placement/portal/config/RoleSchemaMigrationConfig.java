package com.placement.portal.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;

@Configuration
public class RoleSchemaMigrationConfig {

    private static final Logger logger = LoggerFactory.getLogger(RoleSchemaMigrationConfig.class);

    @Bean
    CommandLineRunner migrateUserRoleColumn(JdbcTemplate jdbcTemplate) {
        return args -> {
            try {
                // Older databases may have users.role as ENUM('ADMIN','USER').
                jdbcTemplate.execute("ALTER TABLE users MODIFY COLUMN role VARCHAR(20) NOT NULL");
                jdbcTemplate.update("UPDATE users SET role = 'STUDENT' WHERE role = 'USER'");
            } catch (Exception ex) {
                logger.debug("Role schema migration skipped or already applied", ex);
            }
        };
    }
}
