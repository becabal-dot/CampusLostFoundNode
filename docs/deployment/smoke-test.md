

# Deployment Smoke Test

**Project:** Campus Lost & Found System  
**Date Tested:** December 15, 2026  
**Environment:** Local Development (TEST Clone)  
**Application URL:** http://localhost:3001  
**Tester:** Jua Burce

## Test Results

| No. | Test Scenario | Actual Result | Status |
|---|---|---|---|
| 1 | Open the application | Application opened successfully | PASS |
| 2 | Access /health | HTTP 200 OK; JSON response returned successfully | PASS |
| 3 | Access dashboard without login | Redirected to login page (HTTP 302) | PASS |
| 4 | Student login | Student accessed the dashboard successfully | PASS |
| 5 | Browse lost and found items | Items displayed successfully | PASS |
| 6 | Submit a lost item report | Lost item report submitted successfully | PASS |
| 7 | Submit a found item report | Found item report submitted successfully | PASS |
| 8 | Admin login | Admin accessed the Admin Dashboard successfully | PASS |
| 9 | Admin reviews a report | Admin successfully updated the report status | PASS |
| 10 | Logout | Redirected to login; dashboard access was restricted | PASS |

## Summary

All 10 local smoke-test scenarios passed successfully.

## Remarks

Testing was performed using a separate local test clone with a local MySQL database.

Production deployment and production smoke testing remain pending instructor approval.
