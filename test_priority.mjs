async function test() {
  const res = await fetch('https://api.tharbnk.tharbnk.com/api/admin/service/public');
  const result = await res.json();
  const banking = result.data.Banking || [];
  const items = banking.map(b => ({ name: b.name, priority: b.priority }));
  
  const sortByPriority = (services) => {
    return [...services].sort((a, b) => {
      const pA = (a.priority === 0 || a.priority === undefined) ? Infinity : a.priority;
      const pB = (b.priority === 0 || b.priority === undefined) ? Infinity : b.priority;
      return pA - pB;
    });
  };
  
  console.log("Original:", items);
  console.log("Sorted:", sortByPriority(items));
}
test();
