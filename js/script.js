/* ============================================
   Demo Art Korea - Wedding Invitation Scripts
   ============================================ */

// --- Audio Visibility Control ---
const wdpAudio = document.body.contains(document.getElementById('song'))
    ? document.getElementById('song')
    : false;

document.addEventListener("visibilitychange", event => {
    if (document.visibilityState === "visible") {
        wdpAudio && wdpAudio.play();
    } else {
        wdpAudio && wdpAudio.pause();
    }
});

// --- Guest Name from URL ---
(function () {
    const params = new URLSearchParams(document.location.search);
    let to = params.get("to");
    if (to) {
        const infoTamu = document.getElementsByClassName("info_tamu")[0];
        if (infoTamu) {
            infoTamu.innerHTML = "" + to;
            infoTamu.style.textAlign = "center";
        }
    }
})();

// --- Scroll Lock/Unlock for Opening ---
function disableScrolling() {
    var x = window.scrollX;
    var y = window.scrollY;
    window.onscroll = function () {
        window.scrollTo(x, y);
    };
}

function enableScrolling() {
    window.onscroll = function () { };
}

// --- Opening Button Handler ---
disableScrolling();
document.body.style.overflowY = "hidden";
document.body.style.height = "100vh";

var btnOpens = document.getElementById("btnOpens");
if (btnOpens) {
    btnOpens.onclick = function () {
        document.body.style.overflowY = "unset";
        enableScrolling();
    };

    btnOpens.addEventListener("click", function (event) {
        var song = document.getElementById("song");
        if (song) song.play();
    });
}

// --- Copy Text Function ---
function copyText(el) {
    var content = jQuery(el).siblings('div.copy-content').html();
    var temp = jQuery("<textarea>");
    jQuery("body").append(temp);
    temp.val(content.replace(/<br ?\/?>/g, "\n")).select();
    document.execCommand("copy");
    temp.remove();
    var text = jQuery(el).html();
    jQuery(el).html(jQuery(el).data('message'));
    var counter = 0;
    var interval = setInterval(function () {
        counter++;
        if (counter == 1) {
            jQuery(el).html(text);
        }
    }, 500);
}

// --- Gift Toggle ---
document.addEventListener('DOMContentLoaded', function () {
    jQuery(function ($) {
        $('.btngift').each(function (i) {
            $(this).click(function () {
                $('.showgift').eq(i).slideToggle(1500);
                $(this).hide();
                $('.btngift_close').eq(i).show();
            });
            $('.btngift_close').eq(i).click(function () {
                $('.showgift').eq(i).slideToggle(1500);
                $(this).hide();
                $('.btngift').eq(i).show();
            });
            $('.btngift_close').eq(i).hide();
            if ($(this).hasClass('active')) {
                $('.showgift').eq(i).show();
                $('.btngift').eq(i).hide();
                $('.btngift_close').eq(i).show();
            }
        });
    });
});

// --- Comment Text Replacement ---
(function () {
    var cuiLink = document.getElementById('cui-link-53984');
    if (cuiLink) {
        var txt = cuiLink.innerHTML;
        cuiLink.innerHTML = txt.replace(/Comments/g, "Comments");
    }

    var invCount = document.getElementById('invitation-count-53984');
    if (invCount) {
        var txt1 = invCount.innerHTML;
        var pos1 = txt1
            .replace(/Hadir/g, "Hadir")
            .replace(/Tidak hadir/g, "Tidak Hadir")
            .replace(/Masih Ragu/g, "Masih Ragu");
        invCount.innerHTML = pos1;
    }

    var commentForm = document.getElementById('commentform-53984');
    if (commentForm) {
        var txt2 = commentForm.innerHTML;
        var pos2 = txt2
            .replace(/Nama/g, "Nama")
            .replace(/Ucapan/g, "Ucapan")
            .replace(/Konfirmasi Kehadiran/g, "Konfirmasi Kehadiran")
            .replace(/Datang/g, "Hadir")
            .replace(/Absen/g, "Tidak Hadir")
            .replace(/Mungkin/g, "Masih Ragu")
            .replace(/Kirim/g, "Kirim");
        commentForm.innerHTML = pos2;
    }
})();

// --- Audio Player Controls ---
var settingAutoplay = 'yes';
window.settingAutoplay = settingAutoplay === 'disable' ? false : true;

jQuery("document").ready(function ($) {
    var e = window.settingAutoplay;
    if (e) {
        $("#mute-sound").show();
        if (document.body.contains(document.getElementById("song"))) {
            document.getElementById("song").play();
        }
    } else {
        $("#unmute-sound").show();
    }

    $("#audio-container").click(function (u) {
        if (e) {
            $("#mute-sound").hide();
            $("#unmute-sound").show();
            playAud();
            e = !1;
        } else {
            $("#unmute-sound").hide();
            $("#mute-sound").show();
            playAud();
            e = !0;
        }
    });

    function playAud() {
        if (document.body.contains(document.getElementById("song"))) {
            if (e) {
                document.getElementById("song").pause();
            } else {
                document.getElementById("song").play();
            }
        } else {
            toggleAudio();
        }
    }
});

// --- Advanced Audio Visibility Handler ---
(function () {
    const audioElement = document.getElementById("song");

    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") {
            if (audioElement && !audioElement.paused) {
                audioElement.pause();
            }
            if (typeof player !== "undefined" && player.getPlayerState) {
                if (player.getPlayerState() === YT.PlayerState.PLAYING || player.getPlayerState() === YT.PlayerState.BUFFERING) {
                    player.pauseVideo();
                }
            }
        } else if (document.visibilityState === "visible") {
            if (audioElement && audioElement.paused) {
                audioElement.play().catch((err) => {
                    console.log("Error saat mencoba memutar audio:", err);
                });
            }
            if (typeof player !== "undefined" && player.getPlayerState) {
                if (player.getPlayerState() !== YT.PlayerState.PLAYING) {
                    player.playVideo();
                }
            }
        }
    });

    window.addEventListener("load", () => {
        if (audioElement) {
            audioElement.play().catch((err) => {
                console.log("Error saat mencoba memutar audio saat halaman dimuat:", err);
            });
        }
    });
})();

// --- Reveal on Scroll ---
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 0;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        } else {
            reveals[i].classList.remove("active");
        }
    }
}

window.addEventListener("scroll", reveal);

function revealin() {
    var reveals = document.querySelectorAll(".revealin");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 0;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        } else {
            reveals[i].classList.remove("active");
        }
    }
}

window.addEventListener("scroll", revealin);

// --- DOMContentLoaded: Cover/Amplop Handler ---
document.addEventListener("DOMContentLoaded", function () {
    window.scrollTo(0, 0);

    const metaViewport = document.createElement('meta');
    metaViewport.name = "viewport";
    metaViewport.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no";
    document.head.appendChild(metaViewport);

    const tombolCover = document.getElementById("eltemplate-btnCover");
    if (tombolCover) {
        disableScrolling();
        document.body.style.overflowY = "hidden";
        document.body.style.height = "100vh";

        tombolCover.onclick = function () {
            myFunction();
        };
    }

    function myFunction() {
        document.body.style.overflowY = "unset";
        if (tombolCover) tombolCover.style.visibility = "hidden";
        enableScrolling();
        playAudio();
    }

    function playAudio() {
        const x = document.getElementById("song");
        if (x) x.play();
    }

    jQuery(function ($) {
        $('#eltemplate-btnCover').click(function () {
            $(this).parents('#eltemplate-cover').fadeOut(500);
        });
    });
});

// --- Amplop Toggle ---
var elbtnAmplop = document.getElementById("eltemplate-btnAmplop");
var elamplop = document.getElementById("eltemplate-amplop");

if (elbtnAmplop && elamplop) {
    elbtnAmplop.onclick = function () {
        if (elamplop.style.display === "block") {
            elamplop.style.display = "none";
        } else {
            elamplop.style.display = "block";
        }
    };
}

// --- Elementor Lazyload Observer ---
const lazyloadRunObserver = () => {
    const lazyloadBackgrounds = document.querySelectorAll(`.e-con.e-parent:not(.e-lazyloaded)`);
    const lazyloadBackgroundObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                let lazyloadBackground = entry.target;
                if (lazyloadBackground) {
                    lazyloadBackground.classList.add('e-lazyloaded');
                }
                lazyloadBackgroundObserver.unobserve(entry.target);
            }
        });
    }, { rootMargin: '200px 0px 200px 0px' });
    lazyloadBackgrounds.forEach((lazyloadBackground) => {
        lazyloadBackgroundObserver.observe(lazyloadBackground);
    });
};

const events = ['DOMContentLoaded', 'elementor/lazyload/observe'];
events.forEach((event) => {
    document.addEventListener(event, lazyloadRunObserver);
});

// --- Local Comment System (localStorage) ---
(function () {
    const STORAGE_KEY = 'wedding_comments';
    const commentList = document.getElementById('cui-container-comment-53984');
    const commentForm = document.getElementById('commentform-53984');
    const commentLink = document.getElementById('cui-link-53984');
    const commentWrap = document.getElementById('cui-wrap-commnent-53984');

    if (!commentForm || !commentList) return;

    // Show comments section by default
    if (commentWrap) {
        commentWrap.style.display = 'block';
    }

    // Load saved comments
    function getComments() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (e) {
            return [];
        }
    }

    // Save comments
    function saveComments(comments) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    }

    // Format timestamp
    function timeAgo(dateStr) {
        const now = new Date();
        const date = new Date(dateStr);
        const diff = Math.floor((now - date) / 1000);
        if (diff < 60) return 'Baru saja';
        if (diff < 3600) return Math.floor(diff / 60) + ' menit lalu';
        if (diff < 86400) return Math.floor(diff / 3600) + ' jam lalu';
        if (diff < 2592000) return Math.floor(diff / 86400) + ' hari lalu';
        return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    }

    // Render all comments
    function renderComments() {
        const comments = getComments();
        commentList.innerHTML = '';

        comments.forEach(function (c) {
            var li = document.createElement('li');
            li.className = 'cui-comment-item cui-clearfix';
            li.innerHTML =
                '<div class="cui-comment-content">' +
                '<div class="cui-comment-header">' +
                '<span class="cui-comment-author" style="font-weight:bold; color:#333;">' + escapeHtml(c.name) + '</span>' +
                '<span class="cui-comment-date" style="font-size:11px; color:#999; margin-left:8px;">' + timeAgo(c.date) + '</span>' +
                '</div>' +
                '<div class="cui-comment-text" style="margin-top:4px; color:#555;">' + escapeHtml(c.message) + '</div>' +
                '</div>';
            commentList.appendChild(li);
        });

        // Update comment count
        if (commentLink) {
            commentLink.innerHTML = '<span>' + comments.length + '</span> Ucapan';
        }
    }

    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        var div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Intercept form submit
    commentForm.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopPropagation();

        var nameInput = commentForm.querySelector('#author');
        var messageInput = commentForm.querySelector('[name="comment"]');

        var name = nameInput ? nameInput.value.trim() : '';
        var message = messageInput ? messageInput.value.trim() : '';

        if (!name) {
            alert('Mohon isi nama Anda');
            return;
        }
        if (!message || message.length < 2) {
            alert('Ucapan minimal 2 karakter');
            return;
        }

        var comments = getComments();
        comments.unshift({
            name: name,
            message: message,
            date: new Date().toISOString()
        });
        saveComments(comments);

        // Clear form
        if (nameInput) nameInput.value = '';
        if (messageInput) messageInput.value = '';

        // Re-render
        renderComments();

        // Show success feedback
        var statusEl = document.getElementById('cui-comment-status-53984');
        if (statusEl) {
            statusEl.innerHTML = '<div style="padding:10px; background:#d4edda; color:#155724; border-radius:5px; margin:10px 0;">Terima kasih atas ucapannya! ❤️</div>';
            setTimeout(function () { statusEl.innerHTML = ''; }, 3000);
        }
    });

    // Initial render on load
    renderComments();
})();
