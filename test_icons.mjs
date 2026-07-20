async function test() {
  const res = await fetch('https://api.tharbnk.tharbnk.com/api/admin/service/public');
  const result = await res.json();
  
  const categories = Object.keys(result.data);
  for (const cat of categories) {
    if (cat === 'Bills' || cat === 'Finance' || cat === 'Utility') {
      console.log(`\n--- ${cat} ---`);
      result.data[cat].forEach(s => {
        console.log(`${s.name}: ${s.iconUrl || 'NO_ICON'}`);
      });
    }
  }
}
test();
