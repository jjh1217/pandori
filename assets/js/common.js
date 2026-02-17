//Eenter key 방지 함수
function enterBrakey(e) { 
    if(e.keyCode==13 && e.srcElement.type != "textarea") 
    return false; 
}

//메뉴 열기
$(".header-menu").on("click", function(){
    $(".menu-wrap").fadeIn(280);
    $(".menu-box").animate({right: "0"}, 100);
});

//메뉴 닫기
$(".menu-close").on("click", function(){
    $(".menu-wrap").fadeOut(200);
    $(".menu-box").animate({right: "-100%"}, 200);
});

//뒤로가기 시 로딩 숨기기
$(window).bind("pageshow", function (event) {
    if (event.originalEvent.persisted) {
        $(".loading").hide();
    }
});

//에러 메세지 닫기
$(".error-wrap").on("click", "span", function(){
    $(".error-wrap").slideUp(200);
});

//검색
$(".form-search input").keydown(function(e) {
    if (e.keyCode === 13) {
        if (window.event) {
            if($(this).val().trim() == "") {
                e.preventDefault();
                console.log("검색 입력값 X");
            } else {
                $(".form-search").closest("form").submit();
            }
        }
    }
});

//비밀번호 보기
$(".psw-view").on("click", function(){
    $(this).toggleClass("on");
    if($(this).hasClass("on")) {
        $(this).siblings("input").attr("type", "text");
    } else {
        $(this).siblings("input").attr("type", "password");
    }
});

//필터 toggle
$(".filter_tit").on("click", function(){
    $(this).toggleClass("active");
    if($(this).hasClass("active")) {
        $(".filter_box").slideDown(250);
    } else {
        $(".filter_box").slideUp(250);
    }
});

//필터 닫기
$(document).click(function(e){ 
    if (!$(e.target).is(".filter_tit")) {
        $(".filter_tit").removeClass("active");
        $(".filter_box").slideUp(250);
    } 
});

//아코디언
$(".board_acco a").on("click", function() {
    if($(".board_acco").hasClass("single")){
        //한개만 펼쳐짐
        if ($(this).hasClass("active")) {
            $(this).removeClass("active");
            $(this).siblings("div").slideUp(200);
        } else {
            $(".board_acco a").removeClass("active");
            $(this).addClass("active");
            $(".board_acco div").slideUp(200);
            $(this).siblings("div").slideDown(200);
        }
    } else {
        //모두 펼칠 수 있음
        if (!$(this).hasClass("active")) {
            $(this).addClass("active");
            $(this).siblings("div").slideDown(200);
        } else {
            $(this).removeClass("active");
            $(this).siblings("div").slideUp(200);
        }
    }
});

//글 관련 - CRUD
$(".board_CRUD").children().on("click", function(){
    $(".last .confirm-done").hide();
    $(".reply_box li").removeClass("del");

    if($(this).hasClass("commu_report")) {
        //게시글 신고
        $(".last .commu_report").show();
        replyReset();
        $(".last h3").html("해당 글을 신고 하시겠습니까?");
        $(".last p").html("신고 시 엽기팬돌이 관리에게<br>신고 처리됩니다.");
    } else if($(this).hasClass("commu_del")) {
        //게시글, 문의글 삭제
        $(".last .commu_del").show();
        replyReset();
        $(".last h3").html("해당 글을 삭제 하시겠습니까?");
        $(".last p").html("삭제 시 복구가 불가능하며<br>완전히 삭제됩니다.");
    } else if($(this).hasClass("re_report")) {
        //댓글 신고
        $(".last .re_report").show();
        replyReset();
        $(".last h3").html("댓글을 신고 하시겠습니까?");
        $(".last p").html("신고 시 엽기팬돌이 관리에게<br>신고 처리됩니다.");
    } else if($(this).hasClass("re_update")) {
        //댓글 수정
        $(".reply_update").slideDown(200);
        $(".reply_insert input").val("");
        var reply_text = $(this).closest(".board_CRUD").siblings("p").text();
        $(".reply_update input").val(reply_text).focus();
    } else if($(this).hasClass("re_del")) {
        //댓글 삭제
        $(".last .re_del").show();
        replyReset();
        $(this).closest("li").addClass("del");
        $(".last h3").html("댓글을 삭제 하시겠습니까?");
        $(".last p").html("삭제 시 복구가 불가능하며<br>완전히 삭제됩니다.");
    }
});

//댓글 - 수정 취소
$(".reply_update button").on("click", function(){
    replyReset();
});

//댓글 - enter submit 확인 모달
$(".reply_form input[type='text']").keydown(function(e) {
    if (e.keyCode === 13) {
        if (window.event) {
            e.preventDefault();
            confirmOpen();
            if($(this).val().trim() == "") {
                showGate();
                $(".gate h3").html("댓글을 입력해 주세요.");
                $(".gate p").html("입력된 댓글의 내용이<br>존재하지 않습니다.");
            } else {
                $(".last .confirm-done").hide();
                showLast();
                if($(this).closest("form").hasClass("reply_insert")) {
                    $(".last .re_insert").show();
                    $(".last h3").html("댓글을 등록 하시겠습니까?");
                    $(".last p").html("입력하신 내용으로 댓글이<br>등록됩니다.");
                } else if($(this).closest("form").hasClass("reply_update")) {
                    $(".last .re_update").show();
                    $(".last h3").html("댓글을 수정 하시겠습니까?");
                    $(".last p").html("입력하신 내용으로 댓글이<br>수정됩니다.");
                }
            }
        }
    }
});

//체크박스 효과
$(".form-box input[type='checkbox']").on("click", function(){
    if ($(this).prop("checked")) {
        $(this).parents("label").addClass("active");
    } else {
        $(this).parents("label").removeClass("active");
    }
});

//확인 모달 - 열기
$(".confirm-open").on("click", function(){
    var is_val = true;
    confirmOpen();
    $(".confirm-box").hide();
    
    $(".form-box input, .form-box textarea, .form-box select").each(function(){
        if($(this).parents().hasClass("user_name")) {
            //이름
            if($(this).val() == ""){
                $(".gate h3").html("이름을 입력해 주세요.");
                $(".gate p").html("필수항목을 입력하지 않으셨습니다.<br>다시 한번 더 확인해 주세요.");
                is_val = false;
                return false;
            }
        } else if($(this).parents().hasClass("user_email")) {
            //이메일
            var filter = /^([\w-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;
            if($(this).val() == ""){
                $(".gate h3").html("이메일을 입력해 주세요.");
                $(".gate p").html("필수항목을 입력하지 않으셨습니다.<br>다시 한번 더 확인해 주세요.");
                is_val = false;
                return false;
            } else if (!filter.test($(this).val().trim())) {
                $(".gate h3").html("올바른 형식의 이메일이 아닙니다.");
                $(".gate p").html("메일 형식이 올바르지 않습니다.<br>다시 한번 더 확인해 주세요.");
                is_val = false;
                return false;
            }
        } else if($(this).parents().hasClass("user_id")) {
            //아이디
            if($(this).val() == ""){
                $(".gate h3").html("아이디를 입력해 주세요.");
                $(".gate p").html("필수항목을 입력하지 않으셨습니다.<br>다시 한번 더 확인해 주세요.");
                is_val = false;
                return false;
            }
        } else if($(this).parents().hasClass("user_psw")) {
            //비밀번호
            if($(this).val() == ""){
                $(".gate h3").html("비밀번호를 입력해 주세요.");
                $(".gate p").html("필수항목을 입력하지 않으셨습니다.<br>다시 한번 더 확인해 주세요.");
                is_val = false;
                return false;
            }
        } else if($(this).parents().hasClass("user_pswChk")) {
            //비밀번호 확인
            if($(this).val() == ""){
                $(".gate h3").html("비밀번호를 한번 더 입력해 주세요.");
                $(".gate p").html("위에 입력하신 비밀번호와<br>동일한 비밀번호를 입력해 주세요.");
                is_val = false;
                return false;
            }
        } else if($(this).parents().hasClass("user_pswNew")) {
            //새로운 비밀번호
            if($(this).val() == ""){
                $(".gate h3").html("새로운 비밀번호를 입력해 주세요.");
                $(".gate p").html("필수항목을 입력하지 않으셨습니다.<br>다시 한번 더 확인해 주세요.");
                is_val = false;
                return false;
            }
        }else if($(this).parents().hasClass("chk_servies")) {
            //서비스 이용 약관
            if(!$(this).prop("checked")){
                $(".gate h3").html("서비스 이용 약관에 체크해 주세요.");
                $(".gate p").html("필수항목을 체크 않으셨습니다.<br>다시 한번 더 확인해 주세요.");
                is_val = false;
                return false;
            }
        } else if($(this).parents().hasClass("chk_privacy")) {
            //개인정보처리
            if(!$(this).prop("checked")){
                $(".gate h3").html("개인정보처리방침을 체크해 주세요.");
                $(".gate p").html("필수항목을 체크 않으셨습니다.<br>다시 한번 더 확인해 주세요.");
                is_val = false;
                return false;
            }
        } else if($(this).parents().hasClass("chk_agree")) {
            //결제 및 서비스 이용 약관
            if(!$(this).prop("checked")){
                $(".gate h3").html("이용 약관에 체크해 주세요.");
                $(".gate p").html("필수항목을 체크 않으셨습니다.<br>다시 한번 더 확인해 주세요.");
                is_val = false;
                return false;
            }
        } else if($(this).parents().hasClass("write_tit")) {
            //글 제목
            if($(this).val() == ""){
                $(".gate h3").html("제목을 입력해 주세요.");
                $(".gate p").html("필수항목을 입력하지 않으셨습니다.<br>다시 한번 더 확인해 주세요.");
                is_val = false;
                return false;
            }
        } else if($(this).parents().hasClass("write_txt")) {
            //글 내용
            if($(this).val() == ""){
                $(".gate h3").html("내용을 입력해 주세요.");
                $(".gate p").html("필수항목을 입력하지 않으셨습니다.<br>다시 한번 더 확인해 주세요.");
                is_val = false;
                return false;
            }
        } else if($(this).parents().hasClass("lecture_select")) {
            //코인강의 - 결제수단
            if($(this).val() == ""){
                $(".gate h3").html("결제 수단을 선택해 주세요.");
                $(".gate p").html("필수항목을 선택하지 않으셨습니다.<br>다시 한번 더 확인해 주세요.");
                is_val = false;
                return false;
            }
        }
    });

    console.log("form 완료 : " + is_val);

    if(is_val) {
        showLast();
    } else{
        showGate();
    }
});

//확인 모달 - 닫기 (확인 - submit)
$(".confirm-done").on("click", function(){
    confirmClose();
    if($(this).prop("tagName") == "BUTTON") {
        console.log("form submit 성공");
        //$(this).attr("type", "submit");
        $(".loading").fadeIn(200);
        setTimeout(() => {
            if($(this).hasClass("joinus")) {
                $(location).attr("href", "./result_mail.html");
            } else if($(this).hasClass("lecture_pay_account")) {
                $(location).attr("href", "./lecture_pay_account.html");
            } else if($(this).hasClass("lecture_pay_card")) {
                $(location).attr("href", "./lecture_pay_card.html");
            } else if($(this).hasClass("lecture_complete_account")) {
                $(location).attr("href", "./lecture_complete_account.html");
            } else if($(this).hasClass("lecture_complete_card")) {
                $(location).attr("href", "./lecture_complete_card.html");
            } else if($(this).hasClass("mbs_pay")) {
                $(location).attr("href", "./member_pay_complete.html");
            } else if($(this).hasClass("my_save")) {
                $(location).attr("href", "./mypage.html");
            } else {
                $(location).attr("href", "./main.html");
            }
        }, 2000);
    }

    //댓글 목록 삭제
    if($(".reply_box li").hasClass("del")) {
        $(".reply_box li.del").remove();
    }
});

//확인 모달 - 닫기 (휘소)
$(".confirm-cancel").on("click", function(){
    confirmClose();
});

//확인 모달 - 열기 함수
function confirmOpen(){
    $(".confirm-modal").fadeIn(200);
    $(".confirm-box").slideDown(200);
}

//확인 모달 - 닫기 함수
function confirmClose(){
    $(".confirm-modal").fadeOut(200);
    $(".confirm-box").slideUp(200);
}

//확인 모달 - last 보여주기
function showLast(){
    $(".confirm-box.gate").hide();
    $(".confirm-box.last").show();
}

//확인 모달 - gate 보여주기
function showGate(){
    $(".confirm-box.last").hide();
    $(".confirm-box.gate").show();
}

//Eenter - 방지 함수
function enterBrakey(e) { 
    if(e.keyCode==13 && e.srcElement.type != "textarea") 
    return false; 
} 

//댓글 reset 함수
function replyReset() {
    $(".reply_insert input").val("");
    $(".reply_update").hide();
}