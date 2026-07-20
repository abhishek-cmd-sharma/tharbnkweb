async function test() {
  const res = await fetch('https://api.tharbnk.tharbnk.com/api/admin/service/public');
  const result = await res.json();
  const apiData = result.data;
  console.log("Is array?", Array.isArray(apiData));
  console.log("Keys:", Object.keys(apiData));
}
test();
