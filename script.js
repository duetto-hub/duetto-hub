function showMenu() {
  const menu = document.getElementById("menu");
  menu.classList.remove("hidden");
  menu.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleCategory(id) {
  const groups = document.querySelectorAll(".product-group");
  groups.forEach(group => {
    if (group.id !== id) group.classList.add("hidden");
  });

  const selected = document.getElementById(id);
  selected.classList.toggle("hidden");

  if (!selected.classList.contains("hidden")) {
    selected.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
