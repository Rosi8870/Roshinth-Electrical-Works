'use client';

import React, { useEffect, useState } from 'react';
import { showToast } from '@/lib/toast';

interface QuotationItem {
  id: string;
  desc: string;
  size: string;
  qty: string;
  price: string;
}

function formatMoney(amount: number) {
  return '₹' + amount.toFixed(2);
}

function numberToWords(num: number): string {
  if (num === 0) return 'Zero Rupees Only';

  const a = [
    '',
    'One ',
    'Two ',
    'Three ',
    'Four ',
    'Five ',
    'Six ',
    'Seven ',
    'Eight ',
    'Nine ',
    'Ten ',
    'Eleven ',
    'Twelve ',
    'Thirteen ',
    'Fourteen ',
    'Fifteen ',
    'Sixteen ',
    'Seventeen ',
    'Eighteen ',
    'Nineteen ',
  ];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const inWords = (n: number) => {
    const strNum = Math.floor(n).toString();
    if (strNum.length > 9) return 'overflow';
    const match = ('000000000' + strNum).slice(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
    if (!match) return '';
    let str = '';
    str +=
      Number(match[1]) !== 0
        ? (a[Number(match[1])] || b[Number(match[1][0])] + ' ' + a[Number(match[1][1])]) + 'Crore '
        : '';
    str +=
      Number(match[2]) !== 0
        ? (a[Number(match[2])] || b[Number(match[2][0])] + ' ' + a[Number(match[2][1])]) + 'Lakh '
        : '';
    str +=
      Number(match[3]) !== 0
        ? (a[Number(match[3])] || b[Number(match[3][0])] + ' ' + a[Number(match[3][1])]) +
          'Thousand '
        : '';
    str +=
      Number(match[4]) !== 0
        ? (a[Number(match[4])] || b[Number(match[4][0])] + ' ' + a[Number(match[4][1])]) +
          'Hundred '
        : '';
    str +=
      Number(match[5]) !== 0
        ? (str !== '' ? 'and ' : '') +
          (a[Number(match[5])] || b[Number(match[5][0])] + ' ' + a[Number(match[5][1])]) +
          'Rupees '
        : '';
    return str;
  };

  const parts = num.toFixed(2).split('.');
  const rupees = parseInt(parts[0], 10);
  const paise = parseInt(parts[1], 10);

  let res = inWords(rupees);
  if (rupees === 0) res = 'Zero Rupees ';
  if (paise > 0) {
    res +=
      'and ' +
      (a[paise] || b[Math.floor(paise / 10)] + ' ' + a[paise % 10]) +
      'Paise ';
  }

  return res.trim() + ' Only';
}

function getDefaultDates() {
  const today = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 7);
  return {
    quoteDate: today.toISOString().split('T')[0],
    expiryDate: nextWeek.toISOString().split('T')[0],
  };
}

function createEmptyItem(): QuotationItem {
  return {
    id: Math.random().toString(36).slice(2),
    desc: '',
    size: '',
    qty: '1',
    price: '0',
  };
}

export default function QuotationGenerator() {
  const [quoteTitle, setQuoteTitle] = useState('');
  const [quoteDate, setQuoteDate] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [discountValue, setDiscountValue] = useState('0');
  const [discountType, setDiscountType] = useState<'amount' | 'percent'>('amount');
  const [items, setItems] = useState<QuotationItem[]>([createEmptyItem()]);
  const [showPreview, setShowPreview] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Load saved state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('rew_quotation_data');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setQuoteTitle(data.quoteTitle || '');
        setQuoteDate(data.quoteDate || '');
        setExpiryDate(data.expiryDate || '');
        setClientName(data.clientName || '');
        setClientAddress(data.clientAddress || '');
        setDiscountValue(String(data.discountValue ?? '0'));
        setDiscountType(data.discountType === 'percent' ? 'percent' : 'amount');
        if (Array.isArray(data.items) && data.items.length > 0) {
          setItems(
            data.items.map((it: Partial<QuotationItem>) => ({
              id: Math.random().toString(36).slice(2),
              desc: it.desc || '',
              size: it.size || '',
              qty: String(it.qty ?? '1'),
              price: String(it.price ?? '0'),
            }))
          );
        }
      } catch {
        const defaults = getDefaultDates();
        setQuoteDate(defaults.quoteDate);
        setExpiryDate(defaults.expiryDate);
      }
    } else {
      const defaults = getDefaultDates();
      setQuoteDate(defaults.quoteDate);
      setExpiryDate(defaults.expiryDate);
    }
    setHydrated(true);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(
      'rew_quotation_data',
      JSON.stringify({
        quoteTitle,
        quoteDate,
        expiryDate,
        clientName,
        clientAddress,
        discountValue,
        discountType,
        items: items.map(({ desc, size, qty, price }) => ({ desc, size, qty, price })),
      })
    );
  }, [
    hydrated,
    quoteTitle,
    quoteDate,
    expiryDate,
    clientName,
    clientAddress,
    discountValue,
    discountType,
    items,
  ]);

  const computeRowAmount = (item: QuotationItem) => {
    const price = parseFloat(item.price) || 0;
    const parsedQty = parseFloat(item.qty.trim());
    if (!item.qty.trim() || item.qty.trim() === '-' || isNaN(parsedQty) || parsedQty <= 0) {
      return price;
    }
    return parsedQty * price;
  };

  const subtotal = items.reduce((acc, item) => acc + computeRowAmount(item), 0);
  const dVal = parseFloat(discountValue) || 0;
  const discountAmount = discountType === 'percent' ? subtotal * (dVal / 100) : dVal;
  const total = Math.max(0, subtotal - discountAmount);
  const totalWords = numberToWords(total);

  const updateItem = (idx: number, field: keyof QuotationItem, val: string) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, [field]: val } : it)));
  };

  const addRow = () => setItems((prev) => [...prev, createEmptyItem()]);
  const removeRow = (idx: number) =>
    setItems((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : [createEmptyItem()]));

  const clearForm = () => {
    if (!window.confirm('Are you sure you want to clear the form? All data will be lost.')) return;
    localStorage.removeItem('rew_quotation_data');
    const defaults = getDefaultDates();
    setQuoteTitle('');
    setQuoteDate(defaults.quoteDate);
    setExpiryDate(defaults.expiryDate);
    setClientName('');
    setClientAddress('');
    setDiscountValue('0');
    setDiscountType('amount');
    setItems([createEmptyItem()]);
    showToast('Form cleared successfully.', 'success');
  };

  const handleDragOver = (e: React.DragEvent, targetIdx: number) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === targetIdx) return;
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(dragIndex, 1);
      next.splice(targetIdx, 0, moved);
      return next;
    });
    setDragIndex(targetIdx);
  };

  const generatePDF = async () => {
    showToast('Generating PDF... Please wait.', 'success');
    const originalElement = document.getElementById('printable-quotation');
    if (!originalElement) return;

    const element = originalElement.cloneNode(true) as HTMLElement;
    const wrapper = document.createElement('div');
    wrapper.style.position = 'absolute';
    wrapper.style.top = '0';
    wrapper.style.left = '0';
    wrapper.style.width = '800px';
    wrapper.style.zIndex = '-9999';
    wrapper.style.background = '#fff';
    wrapper.appendChild(element);
    document.body.appendChild(wrapper);

    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ]);

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        scrollY: 0,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      const a4W = 210;
      const imgH = a4W * (canvas.height / canvas.width);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [a4W, imgH],
      });

      const safeName = (clientName || 'Client').replace(/[\s\W]+/g, '_');
      pdf.addImage(imgData, 'JPEG', 0, 0, a4W, imgH);
      pdf.save(`Quotation_${safeName}_${Date.now()}.pdf`);
      showToast('PDF Downloaded!', 'success');
    } catch (err) {
      console.error('PDF error:', err);
      showToast('Error creating PDF. See console.', 'error');
    } finally {
      document.body.removeChild(wrapper);
    }
  };

  return (
    <>
      <div className="container quotation-container reveal-up active">
        <div className="section-header" style={{ textAlign: 'left', marginBottom: 30 }}>
          <h2 className="section-title">
            Generate <span className="text-gradient">Quotation</span>
          </h2>
          <p className="section-subtitle" style={{ margin: 0 }}>
            Fill the details below to generate a professional PDF quotation.
          </p>
        </div>

        {/* Client Details */}
        <div className="quotation-header-form">
          <div className="form-group">
            <label>Project Title (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Electrical Work for New House"
              value={quoteTitle}
              onChange={(e) => setQuoteTitle(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={quoteDate}
              onChange={(e) => setQuoteDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Expiry Date</label>
            <input
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Client Name</label>
            <input
              type="text"
              placeholder="Enter client name"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Client Address / Location</label>
            <input
              type="text"
              placeholder="Enter address"
              value={clientAddress}
              onChange={(e) => setClientAddress(e.target.value)}
            />
          </div>
        </div>

        {/* Items Table */}
        <div className="items-table-wrapper" style={{ overflowX: 'auto' }}>
          <table className="items-table">
            <thead>
              <tr>
                <th style={{ width: '5%' }} />
                <th style={{ width: '30%' }}>Item Name</th>
                <th style={{ width: '15%' }}>Size / Unit</th>
                <th style={{ width: '10%' }}>Quantity</th>
                <th style={{ width: '20%' }}>Unit Price (₹)</th>
                <th style={{ width: '15%' }}>Amount (₹)</th>
                <th style={{ width: '5%' }} />
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr
                  key={item.id}
                  draggable={dragIndex === idx}
                  className={dragIndex === idx ? 'dragging' : ''}
                  onDragStart={() => setDragIndex(idx)}
                  onDragEnd={() => setDragIndex(null)}
                  onDragOver={(e) => handleDragOver(e, idx)}
                >
                  <td style={{ textAlign: 'center', verticalAlign: 'middle', width: '5%' }}>
                    <i
                      className="fas fa-grip-vertical drag-handle"
                      onMouseDown={() => setDragIndex(idx)}
                      onMouseUp={() => setDragIndex(null)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="item-desc"
                      placeholder="Enter item name"
                      value={item.desc}
                      onChange={(e) => updateItem(idx, 'desc', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="item-size"
                      placeholder="e.g. 10m"
                      value={item.size}
                      onChange={(e) => updateItem(idx, 'size', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="item-qty"
                      min="1"
                      value={item.qty}
                      onChange={(e) => updateItem(idx, 'qty', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="item-price"
                      min="0"
                      value={item.price}
                      onChange={(e) => updateItem(idx, 'price', e.target.value)}
                    />
                  </td>
                  <td className="item-amount">{formatMoney(computeRowAmount(item))}</td>
                  <td>
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeRow(idx)}
                      aria-label="Remove row"
                    >
                      <i className="fas fa-trash" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button type="button" className="btn btn-secondary glass-btn" onClick={addRow}>
          <i className="fas fa-plus" /> Add Item
        </button>

        {/* Totals */}
        <div className="quotation-totals">
          <div className="totals-box">
            {discountAmount > 0 && (
              <div
                className="totals-row"
                style={{ color: 'var(--text-color)', opacity: 0.8, fontSize: '1rem' }}
              >
                <span>Subtotal:</span>
                <span>{formatMoney(subtotal)}</span>
              </div>
            )}
            <div
              className="totals-row"
              style={{ alignItems: 'center', gap: 10, marginBottom: 10 }}
            >
              <span style={{ fontSize: '1rem', opacity: 0.8 }}>Discount:</span>
              <div style={{ display: 'flex', gap: 5, flex: 1, justifyContent: 'flex-end' }}>
                <input
                  type="number"
                  min="0"
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  style={{ width: 80, padding: 5, fontSize: '0.9rem' }}
                />
                <select
                  value={discountType}
                  onChange={(e) =>
                    setDiscountType(e.target.value === 'percent' ? 'percent' : 'amount')
                  }
                  style={{
                    padding: 5,
                    borderRadius: 4,
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-color)',
                    color: 'var(--text-color)',
                    fontSize: '0.9rem',
                  }}
                >
                  <option value="amount">₹</option>
                  <option value="percent">%</option>
                </select>
              </div>
            </div>
            <div className="totals-row grand-total">
              <span>Total:</span>
              <span>{formatMoney(total)}</span>
            </div>
            <div
              className="totals-row"
              style={{
                fontSize: '0.85rem',
                color: '#777',
                marginTop: 5,
                textTransform: 'capitalize',
                justifyContent: 'flex-end',
                fontStyle: 'italic',
              }}
            >
              <span>{totalWords}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="actions" style={{ marginTop: 30 }}>
          <button type="button" className="btn btn-secondary glass-btn" onClick={clearForm}>
            <i className="fas fa-trash" /> Clear Form
          </button>
          <button
            type="button"
            className="btn btn-primary glow-btn"
            onClick={() => setShowPreview(true)}
          >
            <i className="fas fa-eye" /> Preview Quotation
          </button>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="preview-modal show">
          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowPreview(false)}
            >
              <i className="fas fa-times" /> Close Preview
            </button>
            <button type="button" className="btn btn-primary glow-btn" onClick={generatePDF}>
              <i className="fas fa-download" /> Download PDF
            </button>
          </div>

          <div className="paper-container">
            <div id="printable-quotation">
              <div className="print-header">
                <div className="print-brand">
                  <img
                    src="/roshinth-electrical-works-logo-nagercoil.png"
                    alt="Roshinth Electrical Works"
                  />
                  <div>
                    <h1>Roshinth Electrical Works</h1>
                    <p>Nagercoil &amp; Kanyakumari | +91 8220296610</p>
                  </div>
                </div>
                <div className="print-details">
                  <h2>Quotation</h2>
                  <p>Date: {quoteDate}</p>
                  {expiryDate && <p>Valid Until: {expiryDate}</p>}
                </div>
              </div>

              <div className="client-info">
                {quoteTitle.trim() && (
                  <p>
                    <strong>Project:</strong> {quoteTitle.trim()}
                  </p>
                )}
                <p>
                  <strong>Client:</strong> {clientName || 'N/A'}
                </p>
                <p>
                  <strong>Address:</strong> {clientAddress || 'N/A'}
                </p>
              </div>

              <table>
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Size / Unit</th>
                    <th className="text-right">Qty</th>
                    <th className="text-right">Unit Price</th>
                    <th className="text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {items
                    .filter((it) => it.desc.trim() !== '')
                    .map((it) => {
                      const parsedQty = parseFloat(it.qty.trim());
                      const displayQty =
                        !it.qty.trim() || it.qty.trim() === '-' || isNaN(parsedQty) || parsedQty <= 0
                          ? ''
                          : it.qty.trim();
                      return (
                        <tr key={it.id}>
                          <td>{it.desc}</td>
                          <td>{it.size}</td>
                          <td className="text-right">{displayQty}</td>
                          <td className="text-right">{formatMoney(parseFloat(it.price) || 0)}</td>
                          <td className="text-right">{formatMoney(computeRowAmount(it))}</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>

              <div className="print-totals">
                {dVal > 0 && (
                  <>
                    <div className="row">
                      <span>Subtotal:</span>
                      <span>{formatMoney(subtotal)}</span>
                    </div>
                    <div className="row">
                      <span>
                        {discountType === 'percent' ? `Discount (${dVal}%):` : 'Discount:'}
                      </span>
                      <span>-{formatMoney(discountAmount)}</span>
                    </div>
                  </>
                )}
                <div className="row grand">
                  <span>Total:</span>
                  <span>{formatMoney(total)}</span>
                </div>
                <p style={{ fontSize: 11, color: '#555', textAlign: 'right', marginTop: 6 }}>
                  {totalWords}
                </p>
              </div>

              <div
                className="print-footer"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  textAlign: 'left',
                  paddingTop: 20,
                }}
              >
                <div>
                  <p>Thank you for choosing Roshinth Electrical Works.</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ marginTop: 30, color: '#000', fontWeight: 600 }}>
                    Authorized by Rajesh
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

