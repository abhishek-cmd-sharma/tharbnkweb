async function testApi() {
  const res = await fetch('https://api.tharbnk.tharbnk.com/api/admin/service/public');
  const data = await res.json();
  console.log(JSON.stringify(data).slice(0, 500));
}

testApi();
