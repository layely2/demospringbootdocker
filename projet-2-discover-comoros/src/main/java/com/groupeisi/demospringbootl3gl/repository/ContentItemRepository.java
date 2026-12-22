package com.groupeisi.demospringbootl3gl.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.groupeisi.demospringbootl3gl.domain.ContentItem;

public interface ContentItemRepository extends JpaRepository<ContentItem, Long> {

    List<ContentItem> findAllByOrderByKindAscSortOrderAsc();
}
