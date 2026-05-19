package com.ailearning.service;

import com.ailearning.dto.LoginRequest;
import com.ailearning.dto.RegisterRequest;
import com.ailearning.entity.User;

import java.util.Map;

public interface UserService {

    void register(RegisterRequest request);

    Map<String, Object> login(LoginRequest request);

    User getUserById(Long id);

    User updateUser(User user);
}
