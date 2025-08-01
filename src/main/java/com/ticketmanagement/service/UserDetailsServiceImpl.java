package com.ticketmanagement.service;

import com.ticketmanagement.entity.Users;
import com.ticketmanagement.model.Role;
import com.ticketmanagement.model.UserDetailsImpl;
import com.ticketmanagement.repository.UsersRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    @Autowired
    private UsersRepository usersRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Users user = usersRepository.findByLogin(username).orElseThrow(() -> new UsernameNotFoundException("User not found"));
        Role role = user.getRole(); // Assumes Users entity has a getRole() method returning Role
        return new UserDetailsImpl(user, role);
    }
}
