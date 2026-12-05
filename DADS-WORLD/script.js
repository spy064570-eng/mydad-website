
'use strict';

const $ = (id) => document.getElementById(id);

const screens = [
  'quizScreen',
  'questionScreen',
  'albumScreen',
  'finalScreen'
];

function showScreen(screenId) {
  screens.forEach(id => {
    $(id).classList.toggle('active', id === screenId);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// MUSIC
const music = $('backgroundMusic');
let musicStarted = false;

function startMusic() {
  if (musicStarted) return;

  music.volume = 0.45;

  music.play()
    .then(() => {
      musicStarted = true;
    })
    .catch(() => {
      console.log('รอให้ผู้ใช้แตะหน้าจอเพื่อเริ่มเพลง');
    });
}

// QUIZ
document.querySelectorAll('.answer-btn').forEach(button => {
  button.addEventListener('click', () => {
    startMusic();

    const answer = button.dataset.answer;

    if (answer === '3') {
      alert('เก่งมากคับบบ 💛');
      showScreen('questionScreen');
    } else {
      alert('ให้คิดอีกทีน้าคุณพ่อแม้วๆ 🥺');
    }
  });
});

// DAD'S QUESTION
$('submitAnswer').addEventListener('click', () => {
  const answer = $('dadAnswer').value.trim();

  if (!answer) {
    alert('คุณพ่ออย่าลืมตอบคำถามก่อนน้า 💛');
    $('dadAnswer').focus();
    return;
  }

  showScreen('albumScreen');
  startAlbum();
});

// PHOTOS: 20 IMAGES
const photos = [
  { src: 'assets/images/photo1.jpg', caption: 'ทุกภาพมีเรื่องราวดี ๆ ของเรา 💛' },
  { src: 'assets/images/photo2.jpg', caption: 'ความทรงจำที่หนูอยากเก็บไว้' },
  { src: 'assets/images/photo3.jpg', caption: 'ขอบคุณที่อยู่ด้วยกันเสมอ' },
  { src: 'assets/images/photo4.jpg', caption: 'ช่วงเวลาดี ๆ ของครอบครัว' },
  { src: 'assets/images/photo5.jpg', caption: 'หนูมีความสุขที่ได้อยู่กับพ่อ' },
  { src: 'assets/images/photo6.jpg', caption: 'รอยยิ้มที่หนูจดจำ' },
  { src: 'assets/images/photo7.jpg', caption: 'เรื่องราวของเรายังมีอีกมากมาย' },
  { src: 'assets/images/photo8.jpg', caption: 'ภาพนี้จะอยู่ในความทรงจำตลอดไป' },
  { src: 'assets/images/photo9.jpg', caption: 'ขอบคุณสำหรับทุกสิ่งนะครับ' },
  { src: 'assets/images/photo10.jpg', caption: 'รักครอบครัวของเราที่สุด' },
  { src: 'assets/images/photo11.jpg', caption: 'อีกหนึ่งความทรงจำของเรา 💛' },
  { src: 'assets/images/photo12.jpg', caption: 'ช่วงเวลาที่มีความหมาย' },
  { src: 'assets/images/photo13.jpg', caption: 'ดีใจที่มีพ่ออยู่ข้าง ๆ' },
  { src: 'assets/images/photo14.jpg', caption: 'ภาพแห่งความสุขของเรา' },
  { src: 'assets/images/photo15.jpg', caption: 'เก็บช่วงเวลาดี ๆ ไว้ด้วยกัน' },
  { src: 'assets/images/photo16.jpg', caption: 'ความทรงจำที่แสนอบอุ่น' },
  { src: 'assets/images/photo17.jpg', caption: 'ขอบคุณที่สร้างรอยยิ้มให้กัน' },
  { src: 'assets/images/photo18.jpg', caption: 'ทุกวันมีความหมายเมื่อมีครอบครัว' },
  { src: 'assets/images/photo19.jpg', caption: 'หนูจะจดจำช่วงเวลาเหล่านี้ไว้' },
  { src: 'assets/images/photo20.jpg', caption: 'รักพ่อและครอบครัวที่สุดเลย 💛' }
];

let currentPhoto = 0;
let albumTimer = null;

$('photoTotal').textContent = photos.length;

function showPhoto(index) {
  const photo = photos[index];
  const image = $('albumPhoto');

  // เริ่มเอฟเฟกต์ใหม่ทุกครั้งที่เปลี่ยนภาพ
  image.classList.remove('watercolor-enter');

  image.onload = () => {
    void image.offsetWidth;
    image.classList.add('watercolor-enter');
  };

  image.onerror = () => {
    $('photoCaption').textContent =
      'ไม่พบไฟล์ ' + photo.src + ' กรุณาตรวจสอบชื่อภาพ';
  };

  image.src = photo.src;

  $('photoCaption').textContent = photo.caption;
  $('photoNumber').textContent =
    String(index + 1).padStart(2, '0');
}

function startAlbum() {
  clearInterval(albumTimer);

  currentPhoto = 0;
  showPhoto(currentPhoto);

  albumTimer = setInterval(() => {
    currentPhoto++;

    if (currentPhoto >= photos.length) {
      clearInterval(albumTimer);
      albumTimer = null;

      showScreen('finalScreen');
      startFinalMessage();
      return;
    }

    showPhoto(currentPhoto);
  }, 5000);
}

// FINAL TYPEWRITER
let typingStarted = false;

function startFinalMessage() {
  if (typingStarted) return;

  typingStarted = true;

  const message = 'รักพ่อนะครับ';
  const target = $('typingText');

  target.textContent = '';

  let index = 0;

  const typingTimer = setInterval(() => {
    target.textContent += message[index];
    index++;

    if (index >= message.length) {
      clearInterval(typingTimer);
    }
  }, 350);
}

console.log('DAD\'S WORLD พร้อมทำงานแล้ว 💛');
