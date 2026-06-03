package com.BookManagement.DTO;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BookResponseTO {

    private Long id;
    private String title;
    private String author;
    private String genre;
    private String status;
}
