package com.ticketmanagement.service.impl;

import com.ticketmanagement.service.HolidayService;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;

@Service
public class HolidayServiceImpl implements HolidayService {

    @Override
    public Set<LocalDate> getNationalHolidays(int year) {
        Set<LocalDate> holidays = new HashSet<>();
        // Exemple pour la France, à adapter selon le pays
        holidays.add(LocalDate.of(year, 1, 1));   // Jour de l'an
        holidays.add(LocalDate.of(year, 5, 1));   // Fête du travail
        holidays.add(LocalDate.of(year, 5, 8));   // Victoire 1945
        holidays.add(LocalDate.of(year, 7, 14));  // Fête nationale
        holidays.add(LocalDate.of(year, 8, 15));  // Assomption
        holidays.add(LocalDate.of(year, 11, 1));  // Toussaint
        holidays.add(LocalDate.of(year, 11, 11)); // Armistice
        holidays.add(LocalDate.of(year, 12, 25)); // Noël
        // ...ajouter autres jours fériés fixes ou calculés...
        return holidays;
    }

    @Override
    public boolean isHoliday(LocalDate date) {
        return getNationalHolidays(date.getYear()).contains(date);
    }
}
