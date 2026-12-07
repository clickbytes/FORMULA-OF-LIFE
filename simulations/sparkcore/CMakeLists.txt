cmake_minimum_required(VERSION 3.20)
project(sparkcore LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
if(NOT CMAKE_BUILD_TYPE)
  set(CMAKE_BUILD_TYPE Release)
endif()
find_package(Threads REQUIRED)

add_library(spark_model INTERFACE)
target_include_directories(spark_model INTERFACE include)

add_executable(sparkcore src/main.cpp)
target_link_libraries(sparkcore PRIVATE spark_model Threads::Threads)

enable_testing()
add_executable(test_spark tests/test_model.cpp)
target_link_libraries(test_spark PRIVATE spark_model)
add_test(NAME spark COMMAND test_spark)
