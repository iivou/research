import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

const SurveyDemo = () => {
  const [phase, setPhase] = useState('landing'); // landing, survey, complete, admin
  const [group, setGroup] = useState(null); // A, B, or C
  const [startTime, setStartTime] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState({});
  const [surveyData, setSurveyData] = useState({
    group: null,
    started: false,
    completed: false,
    responseTime: 0,
    responses: {},
    timestamp: null
  });
  const [allResponses, setAllResponses] = useState([]);

  // 페이지 로드 시 저장된 응답 불러오기
  useEffect(() => {
    loadAllResponses();
  }, []);

  const loadAllResponses = async () => {
    try {
      const keys = await window.storage.list('survey:');
      if (keys && keys.keys) {
        const responses = [];
        for (const key of keys.keys) {
          const data = await window.storage.get(key);
          if (data) {
            responses.push(JSON.parse(data.value));
          }
        }
        setAllResponses(responses);
      }
    } catch (error) {
      console.log('저장된 응답 로드 실패:', error);
    }
  };

  // A그룹: 전통적 척도형 (10문항)
  const groupAQuestions = [
    {
      id: 'a1',
      text: '온라인 강의 플랫폼의 전반적인 사용성에 대해 평가해주세요.',
      type: 'scale',
      scale: 5
    },
    {
      id: 'a2',
      text: '강의 영상의 로딩 속도는 만족스러웠나요?',
      type: 'scale',
      scale: 5
    },
    {
      id: 'a3',
      text: '과제 제출 기능은 직관적이었나요?',
      type: 'scale',
      scale: 5
    },
    {
      id: 'a4',
      text: '화면 구성이 깔끔하고 이해하기 쉬웠나요?',
      type: 'scale',
      scale: 5
    },
    {
      id: 'a5',
      text: '질문/답변 기능은 유용했나요?',
      type: 'scale',
      scale: 5
    },
    {
      id: 'a6',
      text: '알림 기능이 적절했나요?',
      type: 'scale',
      scale: 5
    },
    {
      id: 'a7',
      text: '모바일에서 사용이 편리했나요?',
      type: 'scale',
      scale: 5
    },
    {
      id: 'a8',
      text: '다시 이용할 의향이 있나요?',
      type: 'scale',
      scale: 5
    },
    {
      id: 'a9',
      text: '다른 사람에게 추천하고 싶나요?',
      type: 'scale',
      scale: 5
    },
    {
      id: 'a10',
      text: '기타 의견이 있으시면 자유롭게 작성해주세요.',
      type: 'text'
    }
  ];

  // B그룹: 비주얼 단순형 (5문항, 이모지 활용)
  const groupBQuestions = [
    {
      id: 'b1',
      context: '많은 학생들이 온라인 강의에서 가장 불편해하는 부분이 로딩 속도입니다.',
      text: '당신의 경험은 어땠나요?',
      type: 'emoji',
      options: [
        { emoji: '😤', label: '매우 느림' },
        { emoji: '😐', label: '보통' },
        { emoji: '😊', label: '빠름' }
      ]
    },
    {
      id: 'b2',
      context: '과제 제출 과정에서 많은 학생이 어려움을 겪습니다.',
      text: '과제 제출이 쉬웠나요?',
      type: 'emoji',
      options: [
        { emoji: '😫', label: '어려웠다' },
        { emoji: '😐', label: '보통' },
        { emoji: '😄', label: '쉬웠다' }
      ]
    },
    {
      id: 'b3',
      text: '가장 불편했던 순간을 하나만 선택해주세요.',
      type: 'choice',
      options: [
        '영상 로딩',
        '과제 제출',
        '화면 구성',
        '알림 기능',
        '기타'
      ]
    },
    {
      id: 'b4',
      context: '응답자 68%가 개선이 필요하다고 답했습니다.',
      text: '가장 먼저 개선되었으면 하는 기능은?',
      type: 'choice',
      options: [
        '속도 개선',
        'UI 개선',
        '기능 추가',
        '모바일 최적화'
      ]
    },
    {
      id: 'b5',
      text: '한 줄로 불편했던 점을 말해주세요.',
      type: 'short-text',
      placeholder: '예: 과제 제출 버튼을 찾기 어려웠어요'
    }
  ];

  // C그룹: 자유서술형 (3문항, 안전 프레이밍)
  const groupCQuestions = [
    {
      id: 'c1',
      context: '이 설문은 서비스 개선을 위한 것이며, 불편을 솔직하게 말해도 괜찮습니다. 비난이나 평가 목적이 아닙니다.',
      text: '온라인 강의를 사용하면서 가장 불편했거나 짜증났던 순간을 구체적으로 적어주세요.',
      type: 'textarea',
      placeholder: '예: 과제 마감 10분 전에 제출하려는데 화면이 멈춰서 다시 로그인해야 했어요. 그 과정에서...'
    },
    {
      id: 'c2',
      context: '많은 사람이 "괜히 말해도 소용없다"고 느낍니다. 하지만 당신의 한 문장이 실제 개선으로 이어질 수 있습니다.',
      text: '만약 딱 하나만 고칠 수 있다면, 무엇을 어떻게 바꾸고 싶나요?',
      type: 'textarea',
      placeholder: '예: 과제 제출 버튼을 화면 상단에 고정시켜서 스크롤 없이 바로 보이게...'
    },
    {
      id: 'c3',
      context: '이 응답은 다음 주 업데이트 우선순위 결정에 직접 반영됩니다.',
      text: '다른 학생들에게 꼭 알려주고 싶은 불편사항이나 팁이 있나요?',
      type: 'textarea',
      placeholder: '솔직하게 작성해주세요'
    }
  ];

  const getQuestions = () => {
    switch(group) {
      case 'A': return groupAQuestions;
      case 'B': return groupBQuestions;
      case 'C': return groupCQuestions;
      default: return [];
    }
  };

  const startSurvey = (selectedGroup) => {
    setGroup(selectedGroup);
    setStartTime(Date.now());
    setSurveyData({
      group: selectedGroup,
      started: true,
      completed: false,
      responseTime: 0,
      responses: {},
      timestamp: new Date().toISOString()
    });
    setPhase('survey');
  };

  const handleResponse = (questionId, value) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const nextQuestion = () => {
    const questions = getQuestions();
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      completeSurvey();
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const completeSurvey = async () => {
    const endTime = Date.now();
    const responseTime = Math.floor((endTime - startTime) / 1000);
    
    const finalData = {
      ...surveyData,
      completed: true,
      responseTime,
      responses,
      completedAt: new Date().toISOString()
    };

    // Persistent storage에 저장
    try {
      const responseId = `survey:${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      await window.storage.set(responseId, JSON.stringify(finalData));
      console.log('응답 저장 완료:', responseId);
    } catch (error) {
      console.error('응답 저장 실패:', error);
    }

    setSurveyData(finalData);
    setPhase('complete');
  };

  const viewAdmin = async () => {
    await loadAllResponses();
    setPhase('admin');
  };

  const questions = getQuestions();
  const currentQ = questions[currentQuestion];
  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  // 랜딩 페이지
  if (phase === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-3">
                온라인 강의 경험 설문
              </h1>
              <p className="text-lg text-gray-600">
                더 나은 온라인 교육을 위한 여러분의 소중한 의견을 들려주세요
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8">
              <h3 className="font-semibold text-blue-900 mb-2">📊 연구 안내</h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                이 설문은 "설문 설계 방식이 응답 품질에 미치는 영향" 연구의 일환입니다.
                참여자는 무작위로 세 가지 설문 형식 중 하나를 경험하게 되며,
                여러분의 솔직한 응답이 더 나은 설문 설계와 서비스 개선에 기여합니다.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all"
                   onClick={() => startSurvey('A')}>
                <div className="text-3xl mb-3">📝</div>
                <h3 className="font-bold text-gray-800 mb-2">A그룹</h3>
                <p className="text-sm text-gray-600 mb-3">전통적 척도형</p>
                <div className="text-xs text-gray-500">
                  • 10문항<br/>
                  • 5점 척도<br/>
                  • 예상 시간: 3-5분
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all"
                   onClick={() => startSurvey('B')}>
                <div className="text-3xl mb-3">😊</div>
                <h3 className="font-bold text-gray-800 mb-2">B그룹</h3>
                <p className="text-sm text-gray-600 mb-3">비주얼 단순형</p>
                <div className="text-xs text-gray-500">
                  • 5문항<br/>
                  • 이모지/선택지<br/>
                  • 예상 시간: 1-2분
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all"
                   onClick={() => startSurvey('C')}>
                <div className="text-3xl mb-3">✍️</div>
                <h3 className="font-bold text-gray-800 mb-2">C그룹</h3>
                <p className="text-sm text-gray-600 mb-3">자유서술형</p>
                <div className="text-xs text-gray-500">
                  • 3문항<br/>
                  • 서술형 답변<br/>
                  • 예상 시간: 2-3분
                </div>
              </div>
            </div>

            <button
              onClick={viewAdmin}
              className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              📈 관리자: 수집된 데이터 보기
            </button>
          </div>

          <div className="text-center text-sm text-gray-600">
            <p>본 설문은 데이터 분석 프로젝트의 일환으로 진행됩니다</p>
            <p className="mt-1">개인정보는 수집하지 않으며, 모든 응답은 익명으로 처리됩니다</p>
          </div>
        </div>
      </div>
    );
  }

  // 설문 진행 중
  if (phase === 'survey' && currentQ) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-3xl mx-auto">
          {/* 진행률 바 */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">
                그룹 {group} • 문항 {currentQuestion + 1} / {questions.length}
              </span>
              <span className="text-sm text-gray-600">
                <Clock className="inline w-4 h-4 mr-1" />
                {Math.floor((Date.now() - startTime) / 1000)}초
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* 질문 카드 */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            {/* 맥락 정보 (B, C그룹) */}
            {currentQ.context && (
              <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-6 rounded">
                <p className="text-sm text-amber-900">{currentQ.context}</p>
              </div>
            )}

            {/* 질문 */}
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {currentQ.text}
            </h2>

            {/* 응답 입력 영역 */}
            <div className="mb-8">
              {/* 5점 척도 */}
              {currentQ.type === 'scale' && (
                <div className="flex justify-between items-center gap-4">
                  {[1, 2, 3, 4, 5].map(value => (
                    <button
                      key={value}
                      onClick={() => handleResponse(currentQ.id, value)}
                      className={`flex-1 py-4 rounded-lg border-2 transition-all ${
                        responses[currentQ.id] === value
                          ? 'border-indigo-600 bg-indigo-50 shadow-md'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-2xl font-bold text-gray-700">{value}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {value === 1 && '매우 불만'}
                        {value === 2 && '불만'}
                        {value === 3 && '보통'}
                        {value === 4 && '만족'}
                        {value === 5 && '매우 만족'}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* 이모지 선택 */}
              {currentQ.type === 'emoji' && (
                <div className="flex justify-center gap-8">
                  {currentQ.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleResponse(currentQ.id, option.label)}
                      className={`flex flex-col items-center p-6 rounded-xl border-2 transition-all ${
                        responses[currentQ.id] === option.label
                          ? 'border-indigo-600 bg-indigo-50 shadow-lg'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span className="text-6xl mb-3">{option.emoji}</span>
                      <span className="text-sm font-medium text-gray-700">{option.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* 선택지 */}
              {currentQ.type === 'choice' && (
                <div className="space-y-3">
                  {currentQ.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleResponse(currentQ.id, option)}
                      className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                        responses[currentQ.id] === option
                          ? 'border-indigo-600 bg-indigo-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span className="font-medium text-gray-800">{option}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* 짧은 텍스트 */}
              {currentQ.type === 'short-text' && (
                <input
                  type="text"
                  value={responses[currentQ.id] || ''}
                  onChange={(e) => handleResponse(currentQ.id, e.target.value)}
                  placeholder={currentQ.placeholder}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-600 focus:outline-none"
                />
              )}

              {/* 텍스트 입력 */}
              {(currentQ.type === 'text' || currentQ.type === 'textarea') && (
                <textarea
                  value={responses[currentQ.id] || ''}
                  onChange={(e) => handleResponse(currentQ.id, e.target.value)}
                  placeholder={currentQ.placeholder || '자유롭게 작성해주세요'}
                  rows={currentQ.type === 'textarea' ? 6 : 3}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-600 focus:outline-none resize-none"
                />
              )}
            </div>

            {/* 네비게이션 버튼 */}
            <div className="flex gap-4">
              <button
                onClick={previousQuestion}
                disabled={currentQuestion === 0}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ← 이전
              </button>
              <button
                onClick={nextQuestion}
                className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
              >
                {currentQuestion === questions.length - 1 ? '제출하기' : '다음 →'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 완료 페이지
  if (phase === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              설문 완료! 감사합니다 🎉
            </h1>
            <p className="text-gray-600 mb-8">
              귀중한 시간을 내어 참여해주셔서 감사합니다.<br/>
              여러분의 의견이 더 나은 서비스를 만드는 데 큰 도움이 됩니다.
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-gray-800 mb-4">📊 응답 정보</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-white rounded-lg p-3">
                  <div className="text-gray-500">참여 그룹</div>
                  <div className="text-xl font-bold text-indigo-600">그룹 {surveyData.group}</div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-gray-500">소요 시간</div>
                  <div className="text-xl font-bold text-indigo-600">{surveyData.responseTime}초</div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-gray-500">응답 문항</div>
                  <div className="text-xl font-bold text-indigo-600">{Object.keys(responses).length}개</div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-gray-500">텍스트 응답</div>
                  <div className="text-xl font-bold text-indigo-600">
                    {Object.values(responses).filter(r => typeof r === 'string' && r.length > 10).length}개
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setPhase('landing');
                  setGroup(null);
                  setCurrentQuestion(0);
                  setResponses({});
                }}
                className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
              >
                처음으로
              </button>
              <button
                onClick={viewAdmin}
                className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                전체 데이터 보기
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 관리자 페이지
  if (phase === 'admin') {
    const groupStats = {
      A: allResponses.filter(r => r.group === 'A'),
      B: allResponses.filter(r => r.group === 'B'),
      C: allResponses.filter(r => r.group === 'C')
    };

    const avgTime = (group) => {
      const times = groupStats[group].map(r => r.responseTime);
      return times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0;
    };

    const completionRate = (group) => {
      const completed = groupStats[group].filter(r => r.completed).length;
      return groupStats[group].length > 0 
        ? Math.round((completed / groupStats[group].length) * 100)
        : 0;
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800">📊 수집된 데이터 대시보드</h1>
              <button
                onClick={() => setPhase('landing')}
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
              >
                ← 돌아가기
              </button>
            </div>

            {/* 전체 통계 */}
            <div className="grid grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                <div className="text-sm text-blue-600 mb-2">전체 응답</div>
                <div className="text-3xl font-bold text-blue-900">{allResponses.length}</div>
              </div>
              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6">
                <div className="text-sm text-red-600 mb-2">A그룹</div>
                <div className="text-3xl font-bold text-red-900">{groupStats.A.length}</div>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                <div className="text-sm text-green-600 mb-2">B그룹</div>
                <div className="text-3xl font-bold text-green-900">{groupStats.B.length}</div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
                <div className="text-sm text-purple-600 mb-2">C그룹</div>
                <div className="text-3xl font-bold text-purple-900">{groupStats.C.length}</div>
              </div>
            </div>

            {/* 그룹별 비교 */}
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <h3 className="font-bold text-gray-800 mb-4">그룹별 핵심 지표 비교</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 text-gray-600">지표</th>
                      <th className="text-center py-3 px-4 text-red-600">A그룹</th>
                      <th className="text-center py-3 px-4 text-green-600">B그룹</th>
                      <th className="text-center py-3 px-4 text-purple-600">C그룹</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 px-4 font-medium">응답 수</td>
                      <td className="text-center py-3 px-4">{groupStats.A.length}</td>
                      <td className="text-center py-3 px-4">{groupStats.B.length}</td>
                      <td className="text-center py-3 px-4">{groupStats.C.length}</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 px-4 font-medium">완료율</td>
                      <td className="text-center py-3 px-4">{completionRate('A')}%</td>
                      <td className="text-center py-3 px-4">{completionRate('B')}%</td>
                      <td className="text-center py-3 px-4">{completionRate('C')}%</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 px-4 font-medium">평균 소요시간</td>
                      <td className="text-center py-3 px-4">{avgTime('A')}초</td>
                      <td className="text-center py-3 px-4">{avgTime('B')}초</td>
                      <td className="text-center py-3 px-4">{avgTime('C')}초</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 최근 응답 목록 */}
            <div>
              <h3 className="font-bold text-gray-800 mb-4">최근 응답 ({allResponses.length}개)</h3>
              {allResponses.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>아직 수집된 응답이 없습니다</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {[...allResponses].reverse().slice(0, 20).map((response, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          response.group === 'A' ? 'bg-red-100 text-red-700' :
                          response.group === 'B' ? 'bg-green-100 text-green-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          그룹 {response.group}
                        </span>
                        <div className="text-right">
                          <div className="text-sm text-gray-500">
                            {new Date(response.timestamp).toLocaleString('ko-KR')}
                          </div>
                          <div className="text-sm font-medium text-gray-700">
                            {response.responseTime}초 소요
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">
                        응답 문항: {Object.keys(response.responses).length}개
                        {response.completed && 
                          <span className="ml-2 text-green-600">✓ 완료</span>
                        }
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CSV 다운로드 안내 */}
            <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
              <h3 className="font-semibold text-blue-900 mb-2">💡 데이터 분석 가이드</h3>
              <p className="text-sm text-blue-800 mb-3">
                수집된 데이터를 분석하려면 브라우저 개발자 도구의 Console에서 다음 코드를 실행하세요:
              </p>
              <code className="block bg-blue-100 p-3 rounded text-xs text-blue-900 font-mono">
                {`// 모든 데이터 가져오기
const keys = await window.storage.list('survey:');
const data = [];
for (const key of keys.keys) {
  const item = await window.storage.get(key);
  data.push(JSON.parse(item.value));
}
console.table(data);`}
              </code>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default SurveyDemo;