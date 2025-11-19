import React, { useState, useEffect } from 'react';

const AddEditModal = ({ show, mode, initialData, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        word: '',
        meaning: '',
        example: '',
        status: '',
        importance: '',
        reg_date: ''
    });

    useEffect(() => {
        if (show) {
            if (mode === 'edit' && initialData) {
                setFormData(initialData);
            } else {
                setFormData({
                    word: '',
                    meaning: '',
                    example: '',
                    status: '미암기',
                    importance: '1',
                    reg_date: new Date().toISOString().slice(0, 10)
                });
            }
        }
    }, [show, mode, initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.word || !formData.meaning || !formData.status || !formData.importance || !formData.reg_date) {
            alert('모든 필수 항목(*)을 입력해주세요.');
            return;
        }
        onSubmit(formData);
    };

    if (!show) return null;

    return (
        // Bootstrap 모달 디자인
        <div className="modal fade show" tabIndex="-1" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">
                            {mode === 'add' ? '➕ 새 단어 추가' : '✏️ 단어 수정'}
                        </h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">단어 <span className="text-danger">*</span></label>
                                <input type="text" className="form-control" name="word" value={formData.word} onChange={handleChange} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">의미 <span className="text-danger">*</span></label>
                                <input type="text" className="form-control" name="meaning" value={formData.meaning} onChange={handleChange} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">예문</label>
                                <textarea className="form-control" name="example" rows="3" value={formData.example} onChange={handleChange}></textarea>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">암기 상태 <span className="text-danger">*</span></label>
                                    <select className="form-select" name="status" value={formData.status} onChange={handleChange} required>
                                        <option value="미암기">미암기</option>
                                        <option value="암기 중">암기 중</option>
                                        <option value="암기 완료">암기 완료</option>
                                    </select>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">중요도 <span className="text-danger">*</span></label>
                                    <select className="form-select" name="importance" value={formData.importance} onChange={handleChange} required>
                                        <option value="1">★ (1)</option>
                                        <option value="2">★★ (2)</option>
                                        <option value="3">★★★ (3)</option>
                                    </select>
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">등록일 <span className="text-danger">*</span></label>
                                <input type="date" className="form-control" name="reg_date" value={formData.reg_date} onChange={handleChange} required />
                            </div>
                            
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={onClose}>취소</button>
                                <button type="submit" className={`btn ${mode === 'add' ? 'btn-primary' : 'btn-success'}`}>
                                    {mode === 'add' ? '저장' : '수정 완료'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddEditModal;