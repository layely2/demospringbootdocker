package com.groupeisi.demospringbootl3gl.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.groupeisi.demospringbootl3gl.domain.Place;

public interface PlaceRepository extends JpaRepository<Place, Long> {

    List<Place> findAllByOrderByIslandIdAscSortOrderAsc();
}
