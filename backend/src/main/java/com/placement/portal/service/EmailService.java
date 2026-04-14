package com.placement.portal.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String fromAddress;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public boolean sendVerificationCode(String recipientEmail, String recipientName, String code) {
        if (fromAddress == null || fromAddress.isBlank()) {
            logger.info("Email verification code for {} is {}", recipientEmail, code);
            return false;
        }

        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);
            helper.setTo(recipientEmail);
            helper.setFrom(fromAddress);
            helper.setSubject("Your Placement Portal verification code");
            helper.setText(buildBody(recipientName, code), false);
            mailSender.send(message);
            return true;
        } catch (Exception ex) {
            logger.warn("Failed to send verification email to {}", recipientEmail, ex);
            return false;
        }
    }

    private String buildBody(String recipientName, String code) {
        return "Hello " + recipientName + ",\n\n"
                + "Your verification code is: " + code + "\n\n"
                + "This code expires in 24 hours.\n\n"
                + "Regards,\nPlacement Portal";
    }
}
