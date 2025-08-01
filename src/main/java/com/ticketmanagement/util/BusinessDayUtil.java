package com.ticketmanagement.util;

import com.ticketmanagement.service.HolidayService;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class BusinessDayUtil {

    public static long countBusinessDays(LocalDateTime start, LocalDateTime end, HolidayService holidayService) {
        LocalDate current = start.toLocalDate();
        LocalDate last = end.toLocalDate();
        long count = 0;
        while (!current.isAfter(last)) {
            if (isBusinessDay(current, holidayService)) {
                count++;
            }
            current = current.plusDays(1);
        }
        return count;
    }

    public static boolean isBusinessDay(LocalDate date, HolidayService holidayService) {
        return !(date.getDayOfWeek() == DayOfWeek.SATURDAY ||
                 date.getDayOfWeek() == DayOfWeek.SUNDAY ||
                 holidayService.isHoliday(date));
    }
}
