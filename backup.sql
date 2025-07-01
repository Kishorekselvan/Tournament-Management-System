-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: cricket
-- ------------------------------------------------------
-- Server version	8.0.41

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `equipment`
--

DROP TABLE IF EXISTS `equipment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `equipment` (
  `Equipment_ID` int NOT NULL,
  `Name` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`Equipment_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `equipment`
--

LOCK TABLES `equipment` WRITE;
/*!40000 ALTER TABLE `equipment` DISABLE KEYS */;
INSERT INTO `equipment` VALUES (1,'Cricket Bat'),(2,'Cricket Ball'),(3,'Batting Pads'),(4,'Batting Gloves'),(5,'Helmet'),(6,'Wicket Keeper Pads'),(7,'Wicket Keeper Gloves'),(8,'Stumps'),(9,'Bails'),(10,'Scoreboard');
/*!40000 ALTER TABLE `equipment` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `match_equipment`
--

DROP TABLE IF EXISTS `match_equipment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `match_equipment` (
  `Match_ID` int NOT NULL,
  `Equipment_ID` int NOT NULL,
  `Quantity_Used` int DEFAULT NULL,
  PRIMARY KEY (`Match_ID`,`Equipment_ID`),
  KEY `Equipment_ID` (`Equipment_ID`),
  CONSTRAINT `match_equipment_ibfk_1` FOREIGN KEY (`Match_ID`) REFERENCES `matches` (`Match_ID`),
  CONSTRAINT `match_equipment_ibfk_2` FOREIGN KEY (`Equipment_ID`) REFERENCES `equipment` (`Equipment_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `match_equipment`
--

LOCK TABLES `match_equipment` WRITE;
/*!40000 ALTER TABLE `match_equipment` DISABLE KEYS */;
INSERT INTO `match_equipment` VALUES (1,2,7),(1,3,20),(1,5,10),(1,8,6),(1,9,4),(1,10,1),(2,1,6),(2,2,5),(2,3,21),(2,5,12),(2,8,7),(2,9,3),(2,10,1),(3,1,4),(3,2,8),(3,3,19),(3,5,11),(3,8,6),(3,9,5),(3,10,1),(4,1,7),(4,2,6),(4,3,18),(4,5,9),(4,8,5),(4,9,4),(4,10,1),(5,1,6),(5,2,7),(5,3,22),(5,5,11),(5,8,8),(5,9,3),(5,10,1),(6,1,5),(6,2,9),(6,3,20),(6,5,13),(6,8,7),(6,9,6),(6,10,1),(7,1,6),(7,2,7),(7,3,18),(7,5,12),(7,8,5),(7,9,4),(7,10,1),(8,1,5),(8,2,8),(8,3,21),(8,5,9),(8,8,7),(8,9,6),(8,10,1),(9,1,7),(9,2,6),(9,3,20),(9,5,11),(9,8,8),(9,9,3),(9,10,1),(10,1,6),(10,2,9),(10,3,19),(10,5,10),(10,8,6),(10,9,5),(10,10,1),(11,2,6),(11,3,22),(11,5,11),(11,8,6),(11,9,4),(11,10,1),(12,1,6),(12,2,7),(12,3,19),(12,5,10),(12,8,7),(12,9,5),(12,10,1),(13,1,4),(13,2,8),(13,3,20),(13,5,12),(13,8,6),(13,9,3),(13,10,1),(14,1,7),(14,2,5),(14,3,18),(14,5,9),(14,8,8),(14,9,4),(14,10,1),(15,1,6),(15,2,9),(15,3,21),(15,5,11),(15,8,7),(15,9,6),(15,10,1),(16,1,5),(16,2,7),(16,3,20),(16,5,10),(16,8,6),(16,9,4),(16,10,1),(17,1,6),(17,2,8),(17,3,18),(17,5,9),(17,8,7),(17,9,5),(17,10,1),(18,1,4),(18,2,9),(18,3,22),(18,5,11),(18,8,6),(18,9,3),(18,10,1),(19,1,7),(19,2,5),(19,3,19),(19,5,10),(19,8,8),(19,9,4),(19,10,1),(20,1,6),(20,2,7),(20,3,21),(20,5,12),(20,8,7),(20,9,6),(20,10,1),(21,1,5),(21,2,8),(21,3,22),(21,5,11),(21,8,6),(21,9,4),(21,10,1),(22,1,6),(22,2,9),(22,3,20),(22,5,10),(22,8,7),(22,9,5),(22,10,1),(23,1,5),(23,2,7),(23,3,18),(23,5,9),(23,8,6),(23,9,4),(23,10,1),(24,1,4),(24,2,8),(24,3,21),(24,5,12),(24,8,7),(24,9,5),(24,10,1),(25,1,7),(25,2,6),(25,3,22),(25,5,11),(25,8,6),(25,9,3),(25,10,1),(26,1,6),(26,2,9),(26,3,19),(26,5,10),(26,8,8),(26,9,4),(26,10,1),(27,1,5),(27,2,7),(27,3,20),(27,5,9),(27,8,6),(27,9,4),(27,10,1),(28,1,6),(28,2,8),(28,3,21),(28,5,12),(28,8,7),(28,9,6),(28,10,1);
/*!40000 ALTER TABLE `match_equipment` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `match_umpires`
--

DROP TABLE IF EXISTS `match_umpires`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `match_umpires` (
  `Match_ID` int NOT NULL,
  `Umpire_ID` int NOT NULL,
  PRIMARY KEY (`Match_ID`,`Umpire_ID`),
  KEY `Umpire_ID` (`Umpire_ID`),
  CONSTRAINT `match_umpires_ibfk_2` FOREIGN KEY (`Umpire_ID`) REFERENCES `umpires` (`Umpire_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `match_umpires`
--

LOCK TABLES `match_umpires` WRITE;
/*!40000 ALTER TABLE `match_umpires` DISABLE KEYS */;
INSERT INTO `match_umpires` VALUES (1,1),(6,1),(11,1),(16,1),(22,1),(27,1),(1,2),(7,2),(12,2),(17,2),(23,2),(27,2),(2,3),(6,3),(13,3),(18,3),(22,3),(28,3),(2,4),(7,4),(14,4),(19,4),(23,4),(28,4),(3,5),(8,5),(11,5),(17,5),(20,5),(24,5),(3,6),(9,6),(12,6),(16,6),(21,6),(24,6),(4,7),(8,7),(13,7),(18,7),(25,7),(4,8),(9,8),(14,8),(21,8),(25,8),(5,9),(10,9),(15,9),(19,9),(26,9),(5,10),(10,10),(15,10),(20,10),(26,10);
/*!40000 ALTER TABLE `match_umpires` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `matches`
--

DROP TABLE IF EXISTS `matches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `matches` (
  `Match_ID` int NOT NULL,
  `mdate` date DEFAULT NULL,
  `Venue` varchar(255) DEFAULT NULL,
  `Team1_ID` int DEFAULT NULL,
  `Team2_ID` int DEFAULT NULL,
  `Match_Status` varchar(50) DEFAULT NULL,
  `Result` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`Match_ID`),
  KEY `Team1_ID` (`Team1_ID`),
  KEY `Team2_ID` (`Team2_ID`),
  CONSTRAINT `matches_ibfk_1` FOREIGN KEY (`Team1_ID`) REFERENCES `teams` (`Team_ID`),
  CONSTRAINT `matches_ibfk_2` FOREIGN KEY (`Team2_ID`) REFERENCES `teams` (`Team_ID`),
  CONSTRAINT `matches_chk_1` CHECK ((`Team1_ID` <> `Team2_ID`))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `matches`
--

LOCK TABLES `matches` WRITE;
/*!40000 ALTER TABLE `matches` DISABLE KEYS */;
INSERT INTO `matches` VALUES (1,'2025-04-01','Wankhede Stadium',1,2,'Completed',NULL),(2,'2025-04-02','Chinnaswamy Stadium',1,3,'Completed','Chennai Super Kings wins'),(3,'2025-04-03','Eden Gardens',1,4,'Scheduled',NULL),(4,'2025-04-04','Arun Jaitley Stadium',1,5,'Scheduled',NULL),(5,'2025-04-05','Sawai Mansingh Stadium',1,6,'Scheduled',NULL),(6,'2025-04-06','PCA Stadium',1,7,'Scheduled',NULL),(7,'2025-04-07','Rajiv Gandhi Stadium',1,8,'Scheduled',NULL),(8,'2025-04-08','Wankhede Stadium',2,3,'Scheduled',NULL),(9,'2025-04-09','Chinnaswamy Stadium',2,4,'Scheduled',NULL),(10,'2025-04-10','Eden Gardens',2,5,'Scheduled',NULL),(11,'2025-04-11','Arun Jaitley Stadium',2,6,'Scheduled',NULL),(12,'2025-04-12','Sawai Mansingh Stadium',2,7,'Scheduled',NULL),(13,'2025-04-13','PCA Stadium',2,8,'Scheduled',NULL),(14,'2025-04-14','Rajiv Gandhi Stadium',3,4,'Scheduled',NULL),(15,'2025-04-15','Wankhede Stadium',3,5,'Scheduled',NULL),(16,'2025-04-16','Chinnaswamy Stadium',3,6,'Scheduled',NULL),(17,'2025-04-17','Eden Gardens',3,7,'Scheduled',NULL),(18,'2025-04-18','Arun Jaitley Stadium',3,8,'Scheduled',NULL),(19,'2025-04-19','Sawai Mansingh Stadium',4,5,'Scheduled',NULL),(20,'2025-04-20','PCA Stadium',4,6,'Scheduled',NULL),(21,'2025-04-21','Rajiv Gandhi Stadium',4,7,'Scheduled',NULL),(22,'2025-04-22','Wankhede Stadium',4,8,'Scheduled',NULL),(23,'2025-04-23','Chinnaswamy Stadium',5,6,'Scheduled',NULL),(24,'2025-04-24','Eden Gardens',5,7,'Scheduled',NULL),(25,'2025-04-25','Arun Jaitley Stadium',5,8,'Scheduled',NULL),(26,'2025-04-26','Sawai Mansingh Stadium',6,7,'Scheduled',NULL),(27,'2025-04-27','PCA Stadium',6,8,'Scheduled',NULL),(28,'2025-04-28','Rajiv Gandhi Stadium',7,8,'Scheduled',NULL),(29,'2025-04-02','Wankhede Stadium, Mumbai',3,2,'Scheduled',NULL),(30,'2025-04-02','Wankhede Stadium, Mumbai',3,2,'Scheduled',NULL),(31,'2025-04-02','Wankhede Stadium, Mumbai',3,2,'Scheduled',NULL),(32,'2025-04-02','Wankhede Stadium, Mumbai',3,2,'Scheduled',NULL),(33,'2025-04-02','Wankhede Stadium, Mumbai',3,2,'Scheduled',NULL),(34,'2025-04-02','Wankhede Stadium, Mumbai',3,2,'Scheduled',NULL),(35,'2025-04-02','Wankhede Stadium, Mumbai',3,2,'Completed','Royal Challengers Bangalore wins'),(36,'2025-04-30','Wankhede Stadium, Mumbai',3,2,'Scheduled',NULL),(37,'2025-04-30','Wankhede Stadium, Mumbai',3,2,'Scheduled',NULL),(38,'2025-04-30','Wankhede Stadium, Mumbai',3,2,'Scheduled',NULL),(39,'2025-04-02','Wankhede Stadium, Mumbai',3,2,'Scheduled',NULL),(40,'2025-05-01','MA Chidambaram Stadium, Chennai',1,2,'Scheduled',NULL),(41,'2025-05-02','M. Chinnaswamy Stadium, Bengaluru',1,2,'Scheduled',NULL),(42,'2025-05-02','M. Chinnaswamy Stadium, Bengaluru',1,2,'Scheduled',NULL),(43,'2025-05-02','M. Chinnaswamy Stadium, Bengaluru',1,2,'Scheduled',NULL),(44,'2025-05-02','M. Chinnaswamy Stadium, Bengaluru',1,2,'Scheduled',NULL),(45,'2025-05-03','Eden Gardens, Kolkata',1,2,'Scheduled',NULL),(46,'2025-05-02','M. Chinnaswamy Stadium, Bengaluru',1,2,'Scheduled',NULL),(47,'2025-05-03','Eden Gardens, Kolkata',1,2,'Scheduled',NULL),(48,'2025-05-03','Eden Gardens, Kolkata',1,2,'Scheduled',NULL),(49,'2025-05-03','Eden Gardens, Kolkata',1,2,'Scheduled',NULL),(50,'2025-05-08','MA Chidambaram Stadium, Chennai',1,2,'Scheduled',NULL),(51,'2025-05-02','M. Chinnaswamy Stadium, Bengaluru',1,2,'Scheduled',NULL),(52,'2025-05-02','M. Chinnaswamy Stadium, Bengaluru',1,2,'Scheduled',NULL),(53,'2025-05-02','M. Chinnaswamy Stadium, Bengaluru',1,2,'Scheduled',NULL),(54,'2025-05-02','M. Chinnaswamy Stadium, Bengaluru',1,2,'Scheduled',NULL),(55,'2025-05-02','M. Chinnaswamy Stadium, Bengaluru',1,2,'Scheduled',NULL),(56,'2025-04-29','National Stadium',1,2,'Scheduled',NULL),(57,'2025-04-10','Wankhede Stadium, Mumbai',1,2,'Scheduled',NULL),(58,'2025-04-30','Narendra Modi Stadium, Ahmedabad',1,2,'Scheduled',NULL),(59,'2025-05-08','PCA Stadium, Mohali',2,3,'Scheduled',NULL);
/*!40000 ALTER TABLE `matches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `player_statistics`
--

DROP TABLE IF EXISTS `player_statistics`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `player_statistics` (
  `Stat_ID` int NOT NULL,
  `Player_ID` int DEFAULT NULL,
  `Matches_Played` int DEFAULT NULL,
  `Runs` int DEFAULT NULL,
  `Wickets` int DEFAULT NULL,
  `Total_Sixes` int DEFAULT NULL,
  `Total_Fours` int DEFAULT NULL,
  `Highest_Score` int DEFAULT NULL,
  `Strike_Rate` float DEFAULT NULL,
  `Batting_Average` float DEFAULT NULL,
  `Bowling_Average` float DEFAULT NULL,
  `rating` int DEFAULT NULL,
  PRIMARY KEY (`Stat_ID`),
  KEY `Player_ID` (`Player_ID`),
  CONSTRAINT `player_statistics_ibfk_1` FOREIGN KEY (`Player_ID`) REFERENCES `players` (`Player_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `player_statistics`
--

LOCK TABLES `player_statistics` WRITE;
/*!40000 ALTER TABLE `player_statistics` DISABLE KEYS */;
INSERT INTO `player_statistics` VALUES (1,1,250,7200,5,350,620,122,145.5,50.2,9.5,27),(2,2,180,4800,0,230,450,114,142.1,40,8.9,26),(3,3,200,3200,100,100,310,94,135.3,32.5,24.6,27),(4,4,110,2200,50,90,210,82,137.8,33.4,27.8,31),(5,5,160,1900,130,60,180,66,122.5,28,21.2,31),(6,6,175,1100,180,40,100,44,105.4,22.9,19.5,31),(7,7,140,700,150,30,75,31,98.4,19.2,20.3,31),(8,8,160,1200,100,50,150,72,130.6,30.1,24.9,25),(9,9,120,1800,10,70,170,90,142.7,35.8,NULL,NULL),(10,10,140,2200,15,90,200,95,140.9,34.9,NULL,NULL),(11,11,170,6500,4,300,580,119,147.2,48.6,NULL,NULL),(12,12,245,7500,6,370,640,128,146.8,51.1,NULL,NULL),(13,13,200,5000,2,260,480,112,143.4,41.5,NULL,NULL),(14,14,190,3500,85,110,320,97,136.7,33.6,26.1,28),(15,15,130,2800,40,90,230,85,137.1,34.2,27,28),(16,16,155,2100,115,75,190,75,124.5,30,23.5,31),(17,17,165,1300,170,50,120,51,110.3,26.5,21.3,32),(18,18,145,900,160,35,85,35,101.6,21.9,22.5,33),(19,19,175,1250,105,55,145,70,132.9,32.2,25.6,24),(20,20,135,1950,15,80,180,88,141,36,NULL,NULL),(21,21,165,6800,3,290,560,118,146.5,49.7,NULL,NULL),(22,22,150,4500,1,220,430,110,141.8,39.2,NULL,NULL),(23,23,190,3000,95,105,300,91,134.6,31.8,25.2,27),(24,24,120,2100,55,85,220,84,136.3,32.7,26.5,29),(25,25,150,1800,125,65,170,64,123.6,29.1,22.7,32),(26,26,160,1000,170,45,110,45,107.3,23.4,20.4,32),(27,27,130,800,140,35,80,34,97.5,20.8,21.2,32),(28,28,145,1150,95,55,135,68,128.7,29.4,24.2,26),(29,29,125,1700,8,65,160,88,141.5,35.2,NULL,NULL),(30,30,140,2100,12,85,190,92,139.8,34.1,NULL,NULL),(31,31,185,7000,6,310,590,120,147.1,50.3,NULL,NULL),(32,32,240,7400,4,360,630,126,146.4,50.9,NULL,NULL),(33,33,195,4900,3,250,470,111,143,40.5,NULL,NULL),(34,34,180,3400,88,115,330,95,135.9,34.1,26.4,29),(35,35,140,2700,45,95,220,83,136.6,33.9,27.1,26),(36,36,160,2000,110,70,185,72,122.3,29.6,23.8,29),(37,37,170,1200,165,55,125,52,112.5,25.2,21.8,31),(38,38,150,950,150,38,90,38,102.1,22.1,22.8,31),(39,39,170,1300,110,60,140,73,131.8,31.6,25.9,25),(40,40,130,1850,10,75,175,86,140.5,35.4,NULL,NULL),(41,41,145,2150,15,88,195,93,142.6,36.1,NULL,NULL),(42,42,190,6900,5,305,580,119,147.3,49.9,NULL,NULL),(43,43,235,7300,6,355,620,125,146.7,50.4,NULL,NULL),(44,44,200,4600,2,245,460,110,142.8,39.5,NULL,NULL),(45,45,185,3200,90,110,310,94,136.1,33.8,25.6,28),(46,46,160,2500,50,90,230,85,136.8,33.7,26.8,24),(47,47,175,1900,120,68,200,70,124.2,30.1,23.2,28),(48,48,185,1150,160,52,120,50,110.8,26.4,21.4,28),(49,49,165,1000,145,42,95,42,104.3,23.8,22.5,28),(50,50,180,1350,105,58,130,69,130.9,32.3,25.4,23),(51,51,135,1750,7,70,165,82,139.2,35.1,NULL,NULL),(52,52,150,2050,13,82,185,90,141.1,33.9,NULL,NULL),(53,53,195,7100,4,300,570,118,146.9,50.1,NULL,NULL),(54,54,230,7200,5,350,610,124,146.1,50.6,NULL,NULL),(55,55,190,4700,3,240,450,109,143.2,40.2,NULL,NULL),(56,56,175,3300,85,108,320,96,135.5,34.3,26.2,29),(57,57,150,2600,48,92,215,84,136.9,33.8,27.3,25),(58,58,165,1950,115,66,190,73,123.9,30.4,23.5,29),(59,59,175,1250,160,54,115,53,113.1,25.6,21.6,30),(60,60,160,980,155,40,100,40,101.5,22.4,22.6,30),(61,61,190,1400,110,56,125,66,129.5,31.5,24.9,23),(62,62,150,1800,6,75,160,80,137.4,34.2,NULL,NULL),(63,63,165,2100,12,84,170,89,140.2,35.6,NULL,NULL),(64,64,185,6800,3,295,565,117,147.6,50.2,NULL,NULL),(65,65,225,7350,5,360,625,126,147.2,50.9,NULL,NULL),(66,66,195,4550,4,235,455,108,143.8,39.9,NULL,NULL),(67,67,170,3250,87,112,315,92,136.4,33.9,25.8,30),(68,68,155,2550,53,91,225,87,137.3,34.4,27.1,25),(69,69,165,2000,118,70,205,74,125.3,30.7,23.6,29),(70,70,180,1180,165,53,118,48,111.2,26.7,21.7,29),(71,71,165,1050,150,47,100,44,106.8,24.2,22.3,29),(72,72,190,1450,108,60,128,68,130.6,32.5,25.1,23),(73,73,140,1700,8,72,158,78,138.1,35,NULL,NULL),(74,74,155,2000,10,85,172,86,140.7,35.8,NULL,NULL),(75,75,185,7000,5,310,575,120,147.1,50,NULL,NULL),(76,76,220,7400,6,365,630,127,146.5,51.1,NULL,NULL),(77,77,195,4650,3,238,448,111,143,40.4,NULL,NULL),(78,78,170,3350,83,110,318,95,135.9,34,26.1,30),(79,79,150,2700,51,89,220,83,137.1,34.1,27.2,26),(80,80,165,1980,113,67,198,72,124.4,30.3,23.4,28),(81,81,185,1200,170,55,125,51,110.8,27.1,21.3,29),(82,82,165,980,160,49,104,43,106.2,23.8,22,30),(83,83,190,1500,115,62,130,70,131.3,32.9,24.8,24),(84,84,155,1750,7,79,164,81,138.5,35.3,NULL,NULL),(85,85,170,2050,11,87,176,90,141.1,36,NULL,NULL),(86,86,190,7150,4,315,580,123,147.2,50.4,NULL,NULL),(87,87,225,7550,7,370,640,129,145.9,51.3,NULL,NULL),(88,88,200,4750,2,240,460,115,142.4,41.1,NULL,NULL);
/*!40000 ALTER TABLE `player_statistics` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = cp850 */ ;
/*!50003 SET character_set_results = cp850 */ ;
/*!50003 SET collation_connection  = cp850_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `AfterPlayerStatsInsert` BEFORE INSERT ON `player_statistics` FOR EACH ROW BEGIN
    SET NEW.Rating = CASE
        WHEN NEW.Matches_Played > 0 THEN (
            (NEW.Runs * 0.5) + (NEW.Strike_Rate * 2) + (NEW.Total_Sixes * 2) + (NEW.Total_Fours * 1)
            + (NEW.Wickets * 20) - (NEW.Bowling_Average * 1.5)
            + (NEW.Highest_Score * 1) + (NEW.Matches_Played * 5)
        ) / NEW.Matches_Played
        ELSE 0
    END;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = cp850 */ ;
/*!50003 SET character_set_results = cp850 */ ;
/*!50003 SET collation_connection  = cp850_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `AfterPlayerStatsUpdate` BEFORE UPDATE ON `player_statistics` FOR EACH ROW BEGIN
    SET NEW.Rating = CASE
        WHEN NEW.Matches_Played > 0 THEN (
            (NEW.Runs * 0.5) + (NEW.Strike_Rate * 2) + (NEW.Total_Sixes * 2) + (NEW.Total_Fours * 1)
            + (NEW.Wickets * 20) - (NEW.Bowling_Average * 1.5)
            + (NEW.Highest_Score * 1) + (NEW.Matches_Played * 5)
        ) / NEW.Matches_Played
        ELSE 0
    END;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `players`
--

DROP TABLE IF EXISTS `players`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `players` (
  `Player_ID` int NOT NULL,
  `Name` varchar(100) DEFAULT NULL,
  `Jersey_Number` int DEFAULT NULL,
  `Role` varchar(50) DEFAULT NULL,
  `Team_ID` int DEFAULT NULL,
  PRIMARY KEY (`Player_ID`),
  KEY `Team_ID` (`Team_ID`),
  CONSTRAINT `players_ibfk_1` FOREIGN KEY (`Team_ID`) REFERENCES `teams` (`Team_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `players`
--

LOCK TABLES `players` WRITE;
/*!40000 ALTER TABLE `players` DISABLE KEYS */;
INSERT INTO `players` VALUES (1,'MS Dhoni',7,'Wicketkeeper-Batsman',1),(2,'Ruturaj Gaikwad',31,'Batsman',1),(3,'Ravindra Jadeja',8,'All-Rounder',1),(4,'Deepak Chahar',90,'Bowler',1),(5,'Moeen Ali',18,'All-Rounder',1),(6,'Ben Stokes',55,'All-Rounder',1),(7,'Shivam Dube',25,'All-Rounder',1),(8,'Devon Conway',88,'Batsman',1),(9,'Ambati Rayudu',9,'Batsman',1),(10,'Dwaine Pretorius',29,'All-Rounder',1),(11,'Maheesh Theekshana',34,'Bowler',1),(12,'Rohit Sharma',45,'Batsman',2),(13,'Ishan Kishan',23,'Wicketkeeper-Batsman',2),(14,'Jasprit Bumrah',93,'Bowler',2),(15,'Suryakumar Yadav',63,'Batsman',2),(16,'Tilak Varma',99,'Batsman',2),(17,'Jofra Archer',22,'Bowler',2),(18,'Cameron Green',42,'All-Rounder',2),(19,'Tim David',24,'All-Rounder',2),(20,'Arjun Tendulkar',21,'Bowler',2),(21,'Piyush Chawla',50,'Bowler',2),(22,'Jason Behrendorff',77,'Bowler',2),(23,'Virat Kohli',18,'Batsman',3),(24,'Faf du Plessis',97,'Batsman',3),(25,'Glenn Maxwell',32,'All-Rounder',3),(26,'Dinesh Karthik',19,'Wicketkeeper-Batsman',3),(27,'Mohammed Siraj',73,'Bowler',3),(28,'Harshal Patel',36,'Bowler',3),(29,'Wanindu Hasaranga',69,'Bowler',3),(30,'Shahbaz Ahmed',55,'All-Rounder',3),(31,'Josh Hazlewood',86,'Bowler',3),(32,'Mahipal Lomror',6,'Batsman',3),(33,'Anuj Rawat',66,'Wicketkeeper-Batsman',3),(34,'Shreyas Iyer',41,'Batsman',4),(35,'Andre Russell',12,'All-Rounder',4),(36,'Sunil Narine',74,'All-Rounder',4),(37,'Nitish Rana',4,'Batsman',4),(38,'Rinku Singh',35,'Batsman',4),(39,'Varun Chakravarthy',29,'Bowler',4),(40,'Venkatesh Iyer',45,'All-Rounder',4),(41,'Umesh Yadav',77,'Bowler',4),(42,'Lockie Ferguson',87,'Bowler',4),(43,'Tim Southee',38,'Bowler',4),(44,'Rahmanullah Gurbaz',1,'Wicketkeeper-Batsman',4),(45,'Sanju Samson',11,'Wicketkeeper-Batsman',5),(46,'Jos Buttler',63,'Wicketkeeper-Batsman',5),(47,'Shimron Hetmyer',7,'Batsman',5),(48,'Devdutt Padikkal',14,'Batsman',5),(49,'Yashasvi Jaiswal',23,'Batsman',5),(50,'Ravichandran Ashwin',99,'All-Rounder',5),(51,'Trent Boult',36,'Bowler',5),(52,'Yuzvendra Chahal',3,'Bowler',5),(53,'Navdeep Saini',10,'Bowler',5),(54,'Obed McCoy',78,'Bowler',5),(55,'Riyan Parag',19,'All-Rounder',5),(56,'Aiden Markram',4,'Batsman',6),(57,'Abhishek Sharma',23,'Batsman',6),(58,'Rahul Tripathi',52,'Batsman',6),(59,'Heinrich Klaasen',45,'Wicketkeeper-Batsman',6),(60,'Washington Sundar',5,'All-Rounder',6),(61,'Bhuvneshwar Kumar',15,'Bowler',6),(62,'T Natarajan',44,'Bowler',6),(63,'Umran Malik',24,'Bowler',6),(64,'Marco Jansen',55,'All-Rounder',6),(65,'Fazalhaq Farooqi',99,'Bowler',6),(66,'Mayank Agarwal',16,'Batsman',6),(67,'David Warner',31,'Batsman',7),(68,'Prithvi Shaw',77,'Batsman',7),(69,'Rishabh Pant',17,'Wicketkeeper-Batsman',7),(70,'Axar Patel',20,'All-Rounder',7),(71,'Lalit Yadav',23,'All-Rounder',7),(72,'Mitchell Marsh',8,'All-Rounder',7),(73,'Kuldeep Yadav',18,'Bowler',7),(74,'Anrich Nortje',74,'Bowler',7),(75,'Khaleel Ahmed',28,'Bowler',7),(76,'Chetan Sakariya',46,'Bowler',7),(77,'Sarfaraz Khan',97,'Batsman',7),(78,'Shikhar Dhawan',25,'Batsman',8),(79,'Jonny Bairstow',51,'Wicketkeeper-Batsman',8),(80,'Liam Livingstone',7,'All-Rounder',8),(81,'Jitesh Sharma',12,'Wicketkeeper-Batsman',8),(82,'Sam Curran',58,'All-Rounder',8),(83,'Sikandar Raza',24,'All-Rounder',8),(84,'Kagiso Rabada',25,'Bowler',8),(85,'Arshdeep Singh',2,'Bowler',8),(86,'Rahul Chahar',36,'Bowler',8),(87,'Nathan Ellis',49,'Bowler',8),(88,'Harpreet Brar',95,'Bowler',8);
/*!40000 ALTER TABLE `players` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `schedule`
--

DROP TABLE IF EXISTS `schedule`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `schedule` (
  `match_id` int NOT NULL,
  `match_datetime` datetime NOT NULL,
  PRIMARY KEY (`match_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `schedule`
--

LOCK TABLES `schedule` WRITE;
/*!40000 ALTER TABLE `schedule` DISABLE KEYS */;
INSERT INTO `schedule` VALUES (1,'2025-04-01 15:30:00'),(2,'2025-04-02 19:00:00'),(3,'2025-04-03 15:30:00'),(4,'2025-04-04 19:00:00'),(5,'2025-04-05 15:30:00'),(6,'2025-04-06 19:00:00'),(7,'2025-04-07 15:30:00'),(8,'2025-04-08 19:00:00'),(9,'2025-04-09 15:30:00'),(10,'2025-04-10 19:00:00'),(11,'2025-04-11 15:30:00'),(12,'2025-04-12 19:00:00'),(13,'2025-04-13 15:30:00'),(14,'2025-04-14 19:00:00'),(15,'2025-04-15 15:30:00'),(16,'2025-04-16 19:00:00'),(17,'2025-04-17 15:30:00'),(18,'2025-04-18 19:00:00'),(19,'2025-04-19 15:30:00'),(20,'2025-04-20 19:00:00'),(21,'2025-04-21 15:30:00'),(22,'2025-04-22 19:00:00'),(23,'2025-04-23 15:30:00'),(24,'2025-04-24 19:00:00'),(25,'2025-04-25 15:30:00'),(26,'2025-04-26 19:00:00'),(27,'2025-04-27 15:30:00'),(28,'2025-04-28 19:00:00'),(31,'2025-04-02 19:30:00'),(32,'2025-04-02 19:30:00'),(33,'2025-04-02 19:30:00'),(34,'2025-04-02 19:30:00'),(35,'2025-04-02 19:30:00'),(36,'2025-04-30 19:30:00'),(37,'2025-04-30 19:30:00'),(38,'2025-04-30 19:30:00'),(39,'2025-04-02 19:30:00'),(40,'2025-05-01 19:30:00'),(41,'2025-05-02 19:30:00'),(42,'2025-05-02 19:30:00'),(43,'2025-05-02 19:30:00'),(44,'2025-05-02 19:30:00'),(45,'2025-05-03 19:30:00'),(46,'2025-05-02 19:30:00'),(47,'2025-05-03 19:30:00'),(48,'2025-05-03 19:30:00'),(49,'2025-05-03 19:30:00'),(50,'2025-05-08 19:30:00'),(51,'2025-05-02 19:30:00'),(52,'2025-05-02 19:30:00'),(53,'2025-05-02 19:30:00'),(54,'2025-05-02 19:30:00'),(55,'2025-05-02 19:30:00'),(56,'2025-04-29 18:30:00'),(57,'2025-04-10 19:30:00'),(58,'2025-04-30 19:30:00'),(59,'2025-05-08 19:30:00');
/*!40000 ALTER TABLE `schedule` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `scoreboard`
--

DROP TABLE IF EXISTS `scoreboard`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `scoreboard` (
  `Match_ID` int NOT NULL,
  `Innings_Played` int DEFAULT NULL,
  `Total_Runs` int DEFAULT NULL,
  `Total_Wickets` int DEFAULT NULL,
  `Overs` float DEFAULT NULL,
  `Extras` int DEFAULT NULL,
  `Highest_Score` int DEFAULT NULL,
  `Winning_Team_ID` int DEFAULT NULL,
  PRIMARY KEY (`Match_ID`),
  UNIQUE KEY `Match_ID` (`Match_ID`),
  KEY `Winning_Team_ID` (`Winning_Team_ID`),
  CONSTRAINT `scoreboard_ibfk_1` FOREIGN KEY (`Match_ID`) REFERENCES `matches` (`Match_ID`),
  CONSTRAINT `scoreboard_ibfk_2` FOREIGN KEY (`Winning_Team_ID`) REFERENCES `teams` (`Team_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `scoreboard`
--

LOCK TABLES `scoreboard` WRITE;
/*!40000 ALTER TABLE `scoreboard` DISABLE KEYS */;
INSERT INTO `scoreboard` VALUES (1,2,240,15,40,45,67,1),(2,2,100,20,40,3,200,1),(35,2,400,19,40,24,256,3);
/*!40000 ALTER TABLE `scoreboard` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = cp850 */ ;
/*!50003 SET character_set_results = cp850 */ ;
/*!50003 SET collation_connection  = cp850_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `validate_winning_team` BEFORE INSERT ON `scoreboard` FOR EACH ROW BEGIN
    DECLARE team1 INT;
    DECLARE team2 INT;
    
    SELECT Team1_ID, Team2_ID
    INTO team1, team2
    FROM Matches
    WHERE Match_ID = NEW.Match_ID;
    
    IF NEW.Winning_Team_ID NOT IN (team1, team2) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Winning team must be one of the teams that played the match.';
    END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = cp850 */ ;
/*!50003 SET character_set_results = cp850 */ ;
/*!50003 SET collation_connection  = cp850_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `auto_update_match_status` AFTER INSERT ON `scoreboard` FOR EACH ROW BEGIN
    UPDATE Matches
    SET Match_Status = 'Completed'
    WHERE Match_ID = NEW.Match_ID;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = cp850 */ ;
/*!50003 SET character_set_results = cp850 */ ;
/*!50003 SET collation_connection  = cp850_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `update_team_ranking_after_win` AFTER INSERT ON `scoreboard` FOR EACH ROW BEGIN
    
    DROP TEMPORARY TABLE IF EXISTS Temp_Team_Wins;
    
    CREATE TEMPORARY TABLE Temp_Team_Wins (
        Team_ID INT,
        Wins INT
    );
    
    
    INSERT INTO Temp_Team_Wins (Team_ID, Wins)
    SELECT Winning_Team_ID, COUNT(*) AS Wins
    FROM Scoreboard
    GROUP BY Winning_Team_ID;
    
    
    UPDATE Team_Coach_Captain tcc
    JOIN (
        SELECT Team_ID, RANK() OVER (ORDER BY Wins DESC) AS NewRank
        FROM Temp_Team_Wins
    ) ranked_wins
    ON tcc.Team_ID = ranked_wins.Team_ID
    SET tcc.Ranking = ranked_wins.NewRank;
    
    
    DROP TEMPORARY TABLE Temp_Team_Wins;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = cp850 */ ;
/*!50003 SET character_set_results = cp850 */ ;
/*!50003 SET collation_connection  = cp850_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `set_match_result` AFTER INSERT ON `scoreboard` FOR EACH ROW BEGIN
  DECLARE teamName VARCHAR(255);

  
  SELECT Team_Name INTO teamName
  FROM Teams
  WHERE Team_ID = NEW.Winning_Team_ID;

  
  UPDATE matches
  SET Result = CONCAT(teamName, ' wins'),
      Match_Status = 'Completed'
  WHERE Match_ID = NEW.Match_ID;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `team_coach_captain`
--

DROP TABLE IF EXISTS `team_coach_captain`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `team_coach_captain` (
  `Team_ID` int NOT NULL,
  `Coach` varchar(100) DEFAULT NULL,
  `Captain_ID` int NOT NULL,
  `Ranking` int DEFAULT NULL,
  PRIMARY KEY (`Team_ID`,`Captain_ID`),
  UNIQUE KEY `Captain_ID` (`Captain_ID`),
  CONSTRAINT `team_coach_captain_ibfk_1` FOREIGN KEY (`Team_ID`) REFERENCES `teams` (`Team_ID`),
  CONSTRAINT `team_coach_captain_ibfk_2` FOREIGN KEY (`Captain_ID`) REFERENCES `players` (`Player_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `team_coach_captain`
--

LOCK TABLES `team_coach_captain` WRITE;
/*!40000 ALTER TABLE `team_coach_captain` DISABLE KEYS */;
INSERT INTO `team_coach_captain` VALUES (1,'Stephen Fleming',1,1),(2,'Mark Boucher',12,3),(3,'Chandrakant Pandit',23,2),(4,'Andy Flower',34,6),(5,'Ricky Ponting',45,7),(6,'Kumar Sangakkara',56,4),(7,'Trevor Bayliss',67,8),(8,'Daniel Vettori',78,1);
/*!40000 ALTER TABLE `team_coach_captain` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = cp850 */ ;
/*!50003 SET character_set_results = cp850 */ ;
/*!50003 SET collation_connection  = cp850_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `prevent_duplicate_captain` BEFORE INSERT ON `team_coach_captain` FOR EACH ROW BEGIN
    DECLARE existing_captain INT DEFAULT 0;
    
    SELECT COUNT(*)
    INTO existing_captain
    FROM Team_Coach_Captain
    WHERE Team_ID = NEW.Team_ID;
    
    IF existing_captain > 0 THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'This team already has a captain assigned.';
    END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = cp850 */ ;
/*!50003 SET character_set_results = cp850 */ ;
/*!50003 SET collation_connection  = cp850_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `validate_captain_team` BEFORE INSERT ON `team_coach_captain` FOR EACH ROW BEGIN
    DECLARE player_team_id INT;
    
    
    SELECT Team_ID INTO player_team_id
    FROM Players
    WHERE Player_ID = NEW.Captain_ID;
    
    
    IF player_team_id IS NULL THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Captain does not exist.';
    ELSEIF player_team_id != NEW.Team_ID THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Captain must belong to the same team.';
    END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `teams`
--

DROP TABLE IF EXISTS `teams`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `teams` (
  `Team_ID` int NOT NULL,
  `Team_Name` varchar(100) DEFAULT NULL,
  `Country` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`Team_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `teams`
--

LOCK TABLES `teams` WRITE;
/*!40000 ALTER TABLE `teams` DISABLE KEYS */;
INSERT INTO `teams` VALUES (1,'Chennai Super Kings','India'),(2,'Mumbai Indians','India'),(3,'Royal Challengers Bangalore','India'),(4,'Kolkata Knight Riders','India'),(5,'Rajasthan Royals','India'),(6,'Sunrisers Hyderabad','India'),(7,'Delhi Capitals','India'),(8,'Punjab Kings','India');
/*!40000 ALTER TABLE `teams` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `umpires`
--

DROP TABLE IF EXISTS `umpires`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `umpires` (
  `Umpire_ID` int NOT NULL,
  `Name` varchar(100) DEFAULT NULL,
  `Country` varchar(100) DEFAULT NULL,
  `Experience` int DEFAULT NULL,
  `Date_of_Birth` date DEFAULT NULL,
  PRIMARY KEY (`Umpire_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `umpires`
--

LOCK TABLES `umpires` WRITE;
/*!40000 ALTER TABLE `umpires` DISABLE KEYS */;
INSERT INTO `umpires` VALUES (1,'Nitin Menon','India',12,'1983-11-02'),(2,'Marais Erasmus','South Africa',18,'1964-06-27'),(3,'Paul Reiffel','Australia',15,'1966-04-19'),(4,'Rod Tucker','Australia',14,'1964-08-28'),(5,'Chris Gaffaney','New Zealand',13,'1975-11-30'),(6,'Richard Illingworth','England',17,'1963-08-23'),(7,'Anil Chaudhary','India',10,'1975-09-12'),(8,'Michael Gough','England',11,'1979-12-18'),(9,'Kumar Dharmasena','Sri Lanka',16,'1971-04-24'),(10,'Sundaram Ravi','India',14,'1966-04-22'),(11,'Ravi','India',23,'2025-04-22');
/*!40000 ALTER TABLE `umpires` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `username` varchar(100) DEFAULT NULL,
  `password` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES ('admin','admin123');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `weather`
--

DROP TABLE IF EXISTS `weather`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `weather` (
  `Match_ID` int NOT NULL,
  `forecastdate` date DEFAULT NULL,
  `Mcondition` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`Match_ID`),
  UNIQUE KEY `Match_ID` (`Match_ID`),
  CONSTRAINT `weather_ibfk_1` FOREIGN KEY (`Match_ID`) REFERENCES `matches` (`Match_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `weather`
--

LOCK TABLES `weather` WRITE;
/*!40000 ALTER TABLE `weather` DISABLE KEYS */;
INSERT INTO `weather` VALUES (1,'2025-04-01','Sunny'),(2,'2025-04-02','Cloudy'),(3,'2025-04-03','Rainy'),(4,'2025-04-04','Partly Cloudy'),(5,'2025-04-05','Windy'),(6,'2025-04-06','Sunny'),(7,'2025-04-07','Thunderstorms'),(8,'2025-04-08','Cloudy'),(9,'2025-04-09','Rainy'),(10,'2025-04-10','Sunny'),(11,'2025-04-11','Foggy'),(12,'2025-04-12','Windy'),(13,'2025-04-13','Partly Cloudy'),(14,'2025-04-14','Thunderstorms'),(15,'2025-04-15','Cloudy'),(16,'2025-04-16','Sunny'),(17,'2025-04-17','Rainy'),(18,'2025-04-18','Foggy'),(19,'2025-04-19','Windy'),(20,'2025-04-20','Partly Cloudy'),(21,'2025-04-21','Thunderstorms'),(22,'2025-04-22','Cloudy'),(23,'2025-04-23','Rainy'),(24,'2025-04-24','Sunny'),(25,'2025-04-25','Foggy'),(26,'2025-04-26','Windy'),(27,'2025-04-27','Partly Cloudy'),(28,'2025-04-28','Thunderstorms');
/*!40000 ALTER TABLE `weather` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = cp850 */ ;
/*!50003 SET character_set_results = cp850 */ ;
/*!50003 SET collation_connection  = cp850_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `check_weather_forecast_date` BEFORE INSERT ON `weather` FOR EACH ROW BEGIN
    DECLARE scheduled_date DATE;
    
    SELECT Date
    INTO scheduled_date
    FROM Schedule
    WHERE Match_ID = NEW.Match_ID;
    
    IF NEW.Forecast_Date != scheduled_date THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Forecast date must match the scheduled match date.';
    END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `weather_condition`
--

DROP TABLE IF EXISTS `weather_condition`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `weather_condition` (
  `match_id` int NOT NULL,
  `mdate` date DEFAULT NULL,
  `mcondition` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`match_id`),
  CONSTRAINT `weather_condition_ibfk_1` FOREIGN KEY (`match_id`) REFERENCES `matches` (`Match_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `weather_condition`
--

LOCK TABLES `weather_condition` WRITE;
/*!40000 ALTER TABLE `weather_condition` DISABLE KEYS */;
INSERT INTO `weather_condition` VALUES (1,'2025-04-01','Sunny'),(2,'2025-04-02','Cloudy'),(3,'2025-04-03','Rainy'),(4,'2025-04-04','Partly Cloudy'),(5,'2025-04-05','Windy'),(6,'2025-04-06','Sunny'),(7,'2025-04-07','Thunderstorms'),(8,'2025-04-08','Cloudy'),(9,'2025-04-09','Rainy'),(10,'2025-04-10','Sunny'),(11,'2025-04-11','Foggy'),(12,'2025-04-12','Windy'),(13,'2025-04-13','Partly Cloudy'),(14,'2025-04-14','Thunderstorms'),(15,'2025-04-15','Cloudy'),(16,'2025-04-16','Sunny'),(17,'2025-04-17','Rainy'),(18,'2025-04-18','Foggy'),(19,'2025-04-19','Windy'),(20,'2025-04-20','Partly Cloudy'),(21,'2025-04-21','Thunderstorms'),(22,'2025-04-22','Cloudy'),(23,'2025-04-23','Rainy'),(24,'2025-04-24','Sunny'),(25,'2025-04-25','Foggy'),(26,'2025-04-26','Windy'),(27,'2025-04-27','Partly Cloudy'),(28,'2025-04-28','Thunderstorms'),(56,'2025-04-29','Sunny'),(57,'2025-04-10','Cloudy'),(58,'2025-04-30','Sunny'),(59,'2025-05-08','Thunderstorms');
/*!40000 ALTER TABLE `weather_condition` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-04-27 17:26:51
