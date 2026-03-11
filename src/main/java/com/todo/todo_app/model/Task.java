package com.todo.todo_app.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Task {

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private int id ;
    private String title;
    @Column(name = "description")
    private String desc;
    @Enumerated(EnumType.STRING)
    private TaskStatus status ;
    private Date echeance;
    private String imgUrl;


}
