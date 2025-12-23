<?php
session_start();
$data = json_decode(file_get_contents("php://input"), true);

if ($data["code"] == $_SESSION["codigo"]) {
  echo json_encode(["ok" => true]);
} else {
  echo json_encode(["ok" => false]);
}