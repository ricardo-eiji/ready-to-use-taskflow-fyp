<script>
async function register() {
  const res = await fetch("http://localhost:8002/users/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username.value,
      email: email.value,
      password: password.value
    })
  });

  const data = await res.json();
  console.log(data);
}
</script>
