package com.wodexplorer2.backend.repository;
import com.wodexplorer2.backend.entity.WodVersion;
import java.util.Collection;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.Optional;

public interface WodVersionRepository 

    extends JpaRepository<WodVersion, Long> {

    Optional<WodVersion> findTopByWodIdOrderByVersionNumberDesc(Long wodId);

    @Query("""
        select version from WodVersion version
        where version.wod.id in :wodIds
          and version.versionNumber = (
              select max(latest.versionNumber)
              from WodVersion latest
              where latest.wod.id = version.wod.id
          )
        """)
    List<WodVersion> findLatestByWodIdIn(Collection<Long> wodIds);
}
