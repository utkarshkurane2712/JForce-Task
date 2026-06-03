package com.BookManagement.DTO;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LoginResponseTO {

    private Long id;
    private String username;
    private String email;
    private String fullName;
    private Long roleId;
    private String message;
}
