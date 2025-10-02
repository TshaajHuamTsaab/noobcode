document.addEventListener("DOMContentLoaded", function () {
  // 选项卡切换功能
  const tabs = document.querySelectorAll(".tab")
  const contentBoxes = document.querySelectorAll(".content-box")

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      // 移除所有active类
      tabs.forEach((t) => t.classList.remove("active"))
      contentBoxes.forEach((box) => box.classList.remove("active"))

      // 添加active类到当前选项卡和对应内容
      tab.classList.add("active")
      const tabId = tab.getAttribute("data-tab")
      document.getElementById(tabId).classList.add("active")
    })
  })

  // 菜单弹出功能
  const menuBtn = document.getElementById("menu")
  const popupMenu = document.getElementById("popupMenu")
  let menuVisible = false

  menuBtn.addEventListener("click", function (e) {
    e.stopPropagation()
    menuVisible = !menuVisible
    popupMenu.style.display = menuVisible ? "flex" : "none"
  })

  // 点击其他地方关闭菜单
  document.addEventListener("click", function (e) {
    if (menuVisible && !popupMenu.contains(e.target) && e.target !== menuBtn) {
      menuVisible = false
      popupMenu.style.display = "none"
    }
  })

  // 客服弹窗功能
  const chatIcon = document.getElementById("deepseek-chat-icon")
  const contactWindow = document.getElementById("deepseek-contact-window")
  const closeContact = document.getElementById("close-contact")

  chatIcon.addEventListener("click", () => {
    contactWindow.classList.add("active")
  })

  closeContact.addEventListener("click", () => {
    contactWindow.classList.remove("active")
  })

  // 点击弹窗外部隐藏弹窗
  document.addEventListener("click", (event) => {
    if (!chatIcon.contains(event.target) && !contactWindow.contains(event.target)) {
      contactWindow.classList.remove("active")
    }
  })

  // 添加一些随机背景动画元素
  const bgAnimation = document.querySelector(".bg-animation")
  for (let i = 0; i < 5; i++) {
    const circle = document.createElement("div")
    circle.className = "bg-circle"
    const size = Math.random() * 100 + 50
    circle.style.width = `${size}px`
    circle.style.height = `${size}px`
    circle.style.top = `${Math.random() * 100}%`
    circle.style.left = `${Math.random() * 100}%`
    circle.style.opacity = Math.random() * 0.3 + 0.1
    bgAnimation.appendChild(circle)
  }
})
