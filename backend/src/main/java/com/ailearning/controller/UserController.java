package com.ailearning.controller;

import com.ailearning.common.Result;
import com.ailearning.entity.User;
import com.ailearning.service.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/info")
    public Result<User> getUserInfo(Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        User user = userService.getUserById(userId);
        return Result.success(user);
    }

    @PutMapping("/info")
    public Result<User> updateUserInfo(Authentication authentication, @RequestBody User user) {
        Long userId = (Long) authentication.getPrincipal();
        user.setId(userId);
        User updated = userService.updateUser(user);
        return Result.success(updated);
    }
}
