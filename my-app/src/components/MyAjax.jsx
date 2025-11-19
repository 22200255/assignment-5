import React, { useState, useEffect } from 'react';
import AddEditModal from './AddEditModal'; // 같은 폴더(components)에 있는 모달 불러오기

// [체크리스트] 배포 가능한 REST API 사용 (MockAPI)
const API_URL = 'https://6916d63ca7a34288a27e9151.mockapi.io/word';

const MyAjax = () => {
    const [words, setWords] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // 모달 상태 관리
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
    const [selectedWord, setSelectedWord] = useState(null);

    // [READ] 데이터 목록 불러오기
    const fetchWords = async () => {
        setLoading(true);
        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            // 최신순(ID 역순) 정렬
            const sortedData = data.sort((a, b) => Number(b.id) - Number(a.id));
            setWords(sortedData);
        } catch (error) {
            console.error("데이터 로딩 실패:", error);
            alert("데이터를 불러오는데 실패했습니다.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWords();
    }, []);

   
    const handleDelete = async (id) => {
        if (window.confirm("정말로 이 단어를 삭제하시겠습니까?")) {
            try {
                const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
                if (!response.ok) throw new Error('삭제 실패');
                fetchWords(); // 목록 새로고침
                alert("삭제되었습니다.");
            } catch (error) {
                alert("삭제 중 오류가 발생했습니다.");
            }
        }
    };

   
    const openAddModal = () => {
        setModalMode('add');
        setSelectedWord(null);
        setShowModal(true);
    };

    
    const openEditModal = (word) => {
        setModalMode('edit');
        setSelectedWord(word);
        setShowModal(true);
    };

   
    const handleFormSubmit = async (formData) => {
        try {
            let response;
            if (modalMode === 'add') {
                // 추가 (POST)
                response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
            } else {
                // 수정 (PUT)
                response = await fetch(`${API_URL}/${selectedWord.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
            }

            if (!response.ok) throw new Error('저장 실패');

            alert(modalMode === 'add' ? "단어가 추가되었습니다." : "단어가 수정되었습니다.");
            setShowModal(false); // 모달 닫기
            fetchWords(); // 목록 새로고침

        } catch (error) {
            console.error(error);
            alert("저장 중 오류가 발생했습니다.");
        }
    };

    // 별표 표시 함수
    const renderStars = (count) => {
        const num = parseInt(count) || 0;
        return <span style={{ color: '#ffc107' }}>{'★'.repeat(num)}</span>;
    };

    return (
        <div className="container">
            <h1>📚 나만의 단어장 (React)</h1>
            
            <div className="btn-group-custom">
                <button className="btn btn-primary" onClick={openAddModal}>
                    [+ 새 단어 추가]
                </button>
            </div>

            <div className="table-responsive">
                <table className="table table-hover table-responsive-stack word-table">
                    <thead className="table-light">
                        <tr>
                            <th style={{ width: '20%' }}>단어</th>
                            <th style={{ width: '30%' }}>의미</th>
                            <th style={{ width: '15%' }}>암기 상태</th>
                            <th style={{ width: '15%' }}>중요도</th>
                            <th style={{ width: '10%' }}>등록일</th>
                            <th className="text-center" style={{ width: '10%' }}>관리</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="6" className="text-center p-5">로딩 중...</td>
                            </tr>
                        ) : words.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="text-center p-5">등록된 단어가 없습니다.</td>
                            </tr>
                        ) : (
                            words.map((item) => (
                                <tr key={item.id}>
                                    <td data-label="단어" className="fw-bold text-primary">{item.word}</td>
                                    <td data-label="의미">{item.meaning}</td>
                                    <td data-label="암기 상태">
                                        <span className={`badge ${
                                            item.status === '암기 완료' ? 'bg-success' : 
                                            item.status === '암기 중' ? 'bg-warning text-dark' : 'bg-secondary'
                                        }`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td data-label="중요도">{renderStars(item.importance)}</td>
                                    <td data-label="등록일">{item.reg_date}</td>
                                    <td data-label="관리" className="actions text-center">
                                        <button 
                                            className="btn btn-sm btn-warning me-2 text-white" 
                                            onClick={() => openEditModal(item)}
                                        >
                                            수정
                                        </button>
                                        <button 
                                            className="btn btn-sm btn-danger" 
                                            onClick={() => handleDelete(item.id)}
                                        >
                                            삭제
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <AddEditModal 
                show={showModal}
                mode={modalMode}
                initialData={selectedWord}
                onClose={() => setShowModal(false)}
                onSubmit={handleFormSubmit}
            />
        </div>
    );
};

export default MyAjax;