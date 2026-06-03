package com.BookManagement.Constants;

import lombok.Getter;

@Getter
public enum BookStatus {

    AVAILABLE(1),
    BORROW(2),
    RETURN(3);

    private final long id;

    BookStatus(long id) {
        this.id = id;
    }

    public static String fromId(long id) {
        for (BookStatus value : BookStatus.values()) {
            if (value.id == id) {
                return value.name();
            }
        }
        return "UNKNOWN";
    }
}
