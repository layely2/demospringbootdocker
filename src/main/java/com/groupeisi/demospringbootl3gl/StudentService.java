package com.groupeisi.demospringbootl3gl;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Service;

/**
 * Stores the students in memory: the list is emptied when the application restarts.
 */
@Service
public class StudentService {

    private final List<Student> students = new CopyOnWriteArrayList<>();
    private final AtomicLong nextId = new AtomicLong(1);

    public Student add(String name, String description, String personalUrl, byte[] photo, String photoContentType) {
        Student student = new Student(nextId.getAndIncrement(), name, description, personalUrl, photo, photoContentType);
        students.add(student);
        return student;
    }

    public List<Student> findAll() {
        return List.copyOf(students);
    }

    public Optional<Student> findById(long id) {
        return students.stream().filter(s -> s.id() == id).findFirst();
    }
}
