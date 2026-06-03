package com.BookManagement.Constants;

import lombok.Getter;

@Getter
public enum RoleConstant {

    ADMIN(1),
    USER(2);

    private final long id;

    RoleConstant(long id) {
        this.id = id;
    }

    public static String fromId(long id) {
        for (RoleConstant value : RoleConstant.values()) {
            if (value.id == id) {
                return value.name();
            }
        }
        return "UNKNOWN";
    }
}
