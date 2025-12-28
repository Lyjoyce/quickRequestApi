package com.quickrequest.controller;

import com.quickrequest.model.Request;
import com.quickrequest.repository.RequestRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/v1/requests")
@CrossOrigin(origins = "*")
public class RequestController {

    private final RequestRepository repository;

    public RequestController(RequestRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public Request create(@RequestBody Request request) {
        return repository.save(request);
    }

    @GetMapping
    public List<Request> findAll() {
        return repository.findAll();
    }
}
