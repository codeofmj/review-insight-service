// DOM 요소 선택
const textInput = document.getElementById('text-input');
const charCurrent = document.getElementById('char-current');
const analyzeBtn = document.getElementById('analyze-btn');
const errorMessageDiv = document.getElementById('error-message');

// 모달 관련 DOM 요소
const modalOverlay = document.getElementById('result-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const resultSentiment = document.getElementById('result-sentiment');
const resultConfidence = document.getElementById('result-confidence');
const resultReason = document.getElementById('result-reason');

// 글자 수 제한 상수 설정
const MAX_LENGTH = 1000;

/**
 * 텍스트 입력 시 발생하는 이벤트 핸들러
 * 실시간으로 글자 수를 세고, 공백만 있거나 제한을 초과한 경우 버튼을 비활성화합니다.
 */
textInput.addEventListener('input', () => {
    const text = textInput.value;
    const currentLength = text.length;
    
    // 현재 글자 수 텍스트 업데이트
    charCurrent.textContent = currentLength;

    // 최대 글자 수를 초과한 경우 시각적 경고 (빨간색 텍스트)
    if (currentLength > MAX_LENGTH) {
        charCurrent.style.color = '#c82014'; // Red 색상
    } else {
        charCurrent.style.color = ''; // 기본 색상으로 복구
    }

    // 에러 메시지 초기화 및 숨김
    hideError();

    // 유효성 검사 로직:
    // 1. 공백 제거 후 1글자 이상이어야 함
    // 2. 최대 길이(1000자) 이하이어야 함
    const isValid = text.trim().length > 0 && currentLength <= MAX_LENGTH;
    
    // 유효성 검사 결과에 따라 버튼 활성화 상태 제어 (true면 disabled = false)
    analyzeBtn.disabled = !isValid;
});

/**
 * 감성 분석 버튼 클릭 이벤트 핸들러
 * 백엔드 API와 통신하여 결과를 받아옵니다. (현재는 Mock 데이터 응답)
 */
analyzeBtn.addEventListener('click', async () => {
    // 분석할 텍스트 가져오기
    const text = textInput.value.trim();

    // 1. 로딩 상태 시작: 버튼 텍스트 변경, 요소 비활성화, 에러 숨김
    analyzeBtn.textContent = '분석 중...';
    analyzeBtn.disabled = true;
    textInput.disabled = true;
    hideError();

    try {
        // 2. 백엔드 API로 POST 요청 전송
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: text })
        });

        // JSON 응답 파싱
        const result = await response.json();

        // 3. 통신 결과 처리
        if (response.ok && result.success) {
            // 성공 시 결과 모달 표시
            showModal(result.data);
        } else {
            // 논리적 실패 시 에러 메시지 표시
            showError(result.message || '분석 중 오류가 발생했습니다.');
        }
    } catch (error) {
        // 네트워크 문제 등 치명적인 예외 발생 시
        console.error('API Fetch Error:', error);
        showError('네트워크 연결에 문제가 발생했습니다. 다시 시도해주세요.');
    } finally {
        // 4. 로딩 상태 종료: 버튼 및 입력 상태 복구
        analyzeBtn.textContent = '감성분석';
        analyzeBtn.disabled = false;
        textInput.disabled = false;
    }
});

/**
 * 에러 메시지 표시 함수
 * @param {string} msg - 표시할 에러 메시지
 */
function showError(msg) {
    errorMessageDiv.textContent = msg;
    errorMessageDiv.classList.remove('hidden');
}

/**
 * 에러 메시지 숨김 함수
 */
function hideError() {
    errorMessageDiv.textContent = '';
    errorMessageDiv.classList.add('hidden');
}

/**
 * 모달에 데이터를 반영하고 화면에 표시하는 함수
 * @param {Object} data - 분석 결과 데이터 객체
 */
function showModal(data) {
    // 모달 내 텍스트 요소 값 설정
    resultSentiment.textContent = data.label;
    resultConfidence.textContent = `신뢰도 ${data.confidence}%`;
    resultReason.textContent = data.reason;

    // 기존 감성 클래스를 모두 제거한 뒤, 전달받은 감성 상태에 맞는 클래스 추가 (색상 변경용)
    resultSentiment.className = 'sentiment-badge'; // 기본 클래스로 리셋
    resultSentiment.classList.add(`sentiment-${data.sentiment}`); // 예: 'sentiment-positive'

    // hidden 클래스를 제거하여 모달을 화면에 표시
    modalOverlay.classList.remove('hidden');
}

/**
 * 모달을 화면에서 숨기는 함수
 */
function closeModal() {
    modalOverlay.classList.add('hidden');
}

// [이벤트 설정] 닫기 버튼을 클릭하면 모달 닫기
closeModalBtn.addEventListener('click', closeModal);

// [이벤트 설정] 모달 외부의 어두운 오버레이 영역을 클릭하면 모달 닫기
modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
        closeModal();
    }
});

// [이벤트 설정] 키보드의 ESC 키를 누르면 모달 닫기
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modalOverlay.classList.contains('hidden')) {
        closeModal();
    }
});
