package com.todo.todo_app.service;

import com.todo.todo_app.model.Task;
import com.todo.todo_app.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {
    @Autowired
    TaskRepository taskRepository ;

    public List<Task> getAllTaks(){
        return taskRepository.findAll();
    }

    public Task createTask(Task task){
        return taskRepository.save(task);
    }

    public void deleteTask(int id){
        taskRepository.deleteById(id);
    }

    public Task getTaskById (int id){
       return taskRepository.findById(id).orElse(null);
    }

    public Task updateTask(Task task,Integer id){
        task.setId(id);
        return taskRepository.save(task);
    }
}
