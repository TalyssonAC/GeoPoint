
package br.edu.atitus.geopoint.repositories;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import br.edu.atitus.geopoint.entities.Point;

@Repository
public class PointRepository {

    private final JdbcTemplate jdbcTemplate;

    public PointRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public void save(Point point) {
        String sql = """
                INSERT INTO points
                (id, name, description, latitude, longitude)
                VALUES (?, ?, ?, ?, ?)
                """;

        jdbcTemplate.update(
                sql,
                point.getId(),
                point.getName(),
                point.getDescription(),
                point.getLatitude(),
                point.getLongitude()
        );
    }

    public List<Point> findAll() {
        String sql = """
                SELECT id, name, description, latitude, longitude
                FROM points
                ORDER BY name
                """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> new Point(
                rs.getObject("id", UUID.class),
                rs.getString("name"),
                rs.getString("description"),
                rs.getBigDecimal("latitude"),
                rs.getBigDecimal("longitude")
        ));
    }

    public Optional<Point> findById(UUID id) {
        String sql = """
                SELECT id, name, description, latitude, longitude
                FROM points
                WHERE id = ?
                """;

        List<Point> points = jdbcTemplate.query(
                sql,
                (rs, rowNum) -> new Point(
                        rs.getObject("id", UUID.class),
                        rs.getString("name"),
                        rs.getString("description"),
                        rs.getBigDecimal("latitude"),
                        rs.getBigDecimal("longitude")
                ),
                id
        );

        return points.stream().findFirst();
    }

    public boolean existsByName(String name) {
        String sql = """
                SELECT EXISTS(
                    SELECT 1 FROM points WHERE name = ?
                )
                """;

        Boolean exists = jdbcTemplate.queryForObject(
                sql,
                Boolean.class,
                name
        );

        return Boolean.TRUE.equals(exists);
    }

    public boolean existsByNameAndIdNot(String name, UUID id) {
        String sql = """
                SELECT EXISTS(
                    SELECT 1 FROM points
                    WHERE name = ? AND id <> ?
                )
                """;

        Boolean exists = jdbcTemplate.queryForObject(
                sql,
                Boolean.class,
                name,
                id
        );

        return Boolean.TRUE.equals(exists);
    }

    public boolean update(Point point) {
        String sql = """
                UPDATE points
                SET name = ?,
                    description = ?,
                    latitude = ?,
                    longitude = ?
                WHERE id = ?
                """;

        int affectedRows = jdbcTemplate.update(
                sql,
                point.getName(),
                point.getDescription(),
                point.getLatitude(),
                point.getLongitude(),
                point.getId()
        );

        return affectedRows > 0;
    }

    public boolean deleteById(UUID id) {
        String sql = "DELETE FROM points WHERE id = ?";

        int affectedRows = jdbcTemplate.update(sql, id);

        return affectedRows > 0;
    }
}
