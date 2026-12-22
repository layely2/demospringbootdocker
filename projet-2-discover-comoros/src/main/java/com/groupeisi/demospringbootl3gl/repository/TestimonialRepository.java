package com.groupeisi.demospringbootl3gl.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.groupeisi.demospringbootl3gl.domain.Testimonial;
import com.groupeisi.demospringbootl3gl.domain.TestimonialStatus;

public interface TestimonialRepository extends JpaRepository<Testimonial, Long> {

    List<Testimonial> findTop30ByStatusOrderByCreatedAtDesc(TestimonialStatus status);

    List<Testimonial> findAllByStatusOrderByCreatedAtDesc(TestimonialStatus status);
}
