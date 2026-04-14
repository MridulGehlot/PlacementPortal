package com.placement.portal.service;

import com.placement.portal.model.AppSetting;
import com.placement.portal.repository.AppSettingRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PlatformSettingService {

    public static final String EMAIL_VERIFICATION_ENABLED = "EMAIL_VERIFICATION_ENABLED";

    private final AppSettingRepository appSettingRepository;

    public PlatformSettingService(AppSettingRepository appSettingRepository) {
        this.appSettingRepository = appSettingRepository;
    }

    @Transactional(readOnly = true)
    public boolean isEmailVerificationEnabled() {
        return appSettingRepository.findById(EMAIL_VERIFICATION_ENABLED)
                .map(setting -> Boolean.parseBoolean(setting.getSettingValue()))
                .orElse(false);
    }

    @Transactional
    public boolean updateEmailVerificationEnabled(boolean enabled) {
        AppSetting setting = appSettingRepository.findById(EMAIL_VERIFICATION_ENABLED)
                .orElseGet(() -> {
                    AppSetting created = new AppSetting();
                    created.setSettingKey(EMAIL_VERIFICATION_ENABLED);
                    return created;
                });
        setting.setSettingValue(Boolean.toString(enabled));
        appSettingRepository.save(setting);
        return enabled;
    }

    @Transactional
    public void seedEmailVerificationEnabled(boolean enabled) {
        if (!appSettingRepository.existsById(EMAIL_VERIFICATION_ENABLED)) {
            updateEmailVerificationEnabled(enabled);
        }
    }
}
