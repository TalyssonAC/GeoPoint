
package br.edu.atitus.geopoint.controllers;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.edu.atitus.geopoint.dtos.PointRequest;
import br.edu.atitus.geopoint.dtos.PointResponse;
import br.edu.atitus.geopoint.entities.Point;
import br.edu.atitus.geopoint.services.PointService;

@RestController
@RequestMapping("/api/points")
@CrossOrigin(origins = "*")
public class PointController {

    private final PointService pointService;

    public PointController(PointService pointService) {
        this.pointService = pointService;
    }

    @PostMapping
    public ResponseEntity<PointResponse> create(
            @RequestBody PointRequest request) {

        Point point = pointService.create(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(PointResponse.from(point));
    }

    @GetMapping
    public ResponseEntity<List<PointResponse>> findAll() {

        List<PointResponse> points = pointService.findAll()
                .stream()
                .map(PointResponse::from)
                .toList();

        return ResponseEntity.ok(points);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PointResponse> findById(
            @PathVariable UUID id) {

        Point point = pointService.findById(id);

        return ResponseEntity.ok(PointResponse.from(point));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PointResponse> update(
            @PathVariable UUID id,
            @RequestBody PointRequest request) {

        Point point = pointService.update(id, request);

        return ResponseEntity.ok(PointResponse.from(point));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {

        pointService.delete(id);

        return ResponseEntity.noContent().build();
    }
}
