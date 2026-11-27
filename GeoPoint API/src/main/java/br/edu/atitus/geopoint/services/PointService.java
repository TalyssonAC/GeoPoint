
package br.edu.atitus.geopoint.services;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.edu.atitus.geopoint.dtos.PointRequest;
import br.edu.atitus.geopoint.entities.Point;
import br.edu.atitus.geopoint.repositories.PointRepository;

@Service
public class PointService {

    private final PointRepository pointRepository;

    public PointService(PointRepository pointRepository) {
        this.pointRepository = pointRepository;
    }

    public Point create(PointRequest request) {

        Point point = buildPoint(UUID.randomUUID(), request);

        if (pointRepository.existsByName(point.getName())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Já existe um ponto cadastrado com esse nome."
            );
        }

        pointRepository.save(point);

        return point;
    }

    public List<Point> findAll() {
        return pointRepository.findAll();
    }

    public Point findById(UUID id) {
        return pointRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Ponto não encontrado."
                ));
    }

    public Point update(UUID id, PointRequest request) {

        // Confirma que o ponto existe
        findById(id);

        Point point = buildPoint(id, request);

        // Verifica duplicidade, ignorando o próprio registro
        if (pointRepository.existsByNameAndIdNot(point.getName(), id)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Já existe outro ponto cadastrado com esse nome."
            );
        }

        boolean updated = pointRepository.update(point);

        if (!updated) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Ponto não encontrado."
            );
        }

        return point;
    }

    public void delete(UUID id) {

        boolean deleted = pointRepository.deleteById(id);

        if (!deleted) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Ponto não encontrado."
            );
        }
    }

    private Point buildPoint(UUID id, PointRequest request) {

        if (request == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Os dados do ponto são obrigatórios."
            );
        }

        // Validação do nome
        if (request.name() == null || request.name().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "O nome do ponto é obrigatório."
            );
        }

        String name = request.name().trim();

        if (name.length() > 100) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "O nome deve ter no máximo 100 caracteres."
            );
        }

        // Tratamento da descrição
        String description = request.description() == null
                ? null
                : request.description().trim();

        if (description != null && description.length() > 255) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A descrição deve ter no máximo 255 caracteres."
            );
        }

        // Validação da latitude
        BigDecimal latitude = request.latitude();

        if (latitude == null ||
                latitude.compareTo(BigDecimal.valueOf(-90)) < 0 ||
                latitude.compareTo(BigDecimal.valueOf(90)) > 0) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A latitude deve estar entre -90 e 90."
            );
        }

        // Validação da longitude
        BigDecimal longitude = request.longitude();

        if (longitude == null ||
                longitude.compareTo(BigDecimal.valueOf(-180)) < 0 ||
                longitude.compareTo(BigDecimal.valueOf(180)) > 0) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A longitude deve estar entre -180 e 180."
            );
        }

        return new Point(
                id,
                name,
                description,
                latitude,
                longitude
        );
    }
}
