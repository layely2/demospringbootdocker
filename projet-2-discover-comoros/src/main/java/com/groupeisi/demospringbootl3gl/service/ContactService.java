package com.groupeisi.demospringbootl3gl.service;

import java.time.format.DateTimeFormatter;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.groupeisi.demospringbootl3gl.domain.ContactMessage;
import com.groupeisi.demospringbootl3gl.dto.AdminMessageDto;
import com.groupeisi.demospringbootl3gl.dto.ContactRequest;
import com.groupeisi.demospringbootl3gl.repository.ContactMessageRepository;
import com.groupeisi.demospringbootl3gl.web.ApiException;

@Service
public class ContactService {

    private final ContactMessageRepository messages;

    public ContactService(ContactMessageRepository messages) {
        this.messages = messages;
    }

    @Transactional
    public void save(ContactRequest request) {
        messages.save(new ContactMessage(
                TestimonialService.clean(request.name()), request.email().strip(),
                TestimonialService.clean(request.subject()), TestimonialService.clean(request.message()),
                Lang.normalize(request.lang())));
    }

    @Transactional(readOnly = true)
    public List<AdminMessageDto> all() {
        return messages.findAllByOrderByCreatedAtDesc().stream()
                .map(m -> new AdminMessageDto(m.getId(), m.getName(), m.getEmail(), m.getSubject(), m.getMessage(),
                        m.getLang(), m.isHandled(), m.getCreatedAt().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME)))
                .toList();
    }

    @Transactional
    public void markHandled(long id) {
        ContactMessage message = messages.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "not_found"));
        message.setHandled(true);
    }
}
