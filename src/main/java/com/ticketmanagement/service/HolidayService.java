package com.ticketmanagement.service;

import java.time.LocalDate;
import java.util.Set;

public interface HolidayService {
    Set<LocalDate> getNationalHolidays(int year);
    boolean isHoliday(LocalDate date);
}
