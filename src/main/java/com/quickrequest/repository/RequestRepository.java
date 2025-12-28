package com.quickrequest.repository;

import com.quickrequest.model.Request;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RequestRepository extends JpaRepository<Request, Long> { }

