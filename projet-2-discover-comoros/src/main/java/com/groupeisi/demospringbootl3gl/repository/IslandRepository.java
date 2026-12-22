package com.groupeisi.demospringbootl3gl.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.groupeisi.demospringbootl3gl.domain.Island;

public interface IslandRepository extends JpaRepository<Island, Long> {

    List<Island> findAllByOrderBySortOrderAsc();
}
