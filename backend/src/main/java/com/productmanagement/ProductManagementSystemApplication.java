// package com.productmanagement;

// import org.springframework.boot.SpringApplication;
// import org.springframework.boot.autoconfigure.SpringBootApplication;

// @SpringBootApplication
// public class ProductManagementSystemApplication {

// 	public static void main(String[] args) {
// 		SpringApplication.run(ProductManagementSystemApplication.class, args);
// 	}

// }
package com.productmanagement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ProductManagementSystemApplication {

    public static void main(String[] args) {
        SpringApplication.run(ProductManagementSystemApplication.class, args);
        System.out.println("===========================================");
        System.out.println("✅ Product Management System is running!");
        System.out.println("🚀 Server: http://localhost:8080");
        System.out.println("📚 API Docs: http://localhost:8080/api");
        System.out.println("===========================================");
    }
}