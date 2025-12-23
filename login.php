<?php
session_start();
$data = json_decode(file_get_contents("php://input"), true);

$senhaCorreta = "aranha09";
$emailCorreto = "icarocoo123@gmail.com";

if ($data["senha"] === $senhaCorreta && $data["email"] === $emailCorreto) {

  $codigo = rand(100000, 999999);
  $_SESSION["codigo"] = $codigo;

  $assunto = "Seu código de acesso";
  $mensagem = "Seu código é: $codigo";
  $headers = "From: noreply@seusite.com";

  mail($emailCorreto, $assunto, $mensagem, $headers);

  echo json_encode([
    "ok" => true,
    "session" => session_id()
  ]);
} else {
  echo json_encode(["ok" => false]);
}