
package br.edu.atitus.geopoint.dtos;

import java.math.BigDecimal;
import java.util.UUID;

import br.edu.atitus.geopoint.entities.Point;

public record PointResponse(
        UUID id,
        String name,
        String description,
        BigDecimal latitude,
        BigDecimal longitude
) {

    public static PointResponse from(Point point) {
        return new PointResponse(
                point.getId(),
                point.getName(),
                point.getDescription(),
                point.getLatitude(),
                point.getLongitude()
        );
    }
}
