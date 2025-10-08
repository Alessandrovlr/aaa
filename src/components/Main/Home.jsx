export const MainHome = () => {
    return(
        <div>
            <main className="main-content">
            <div className="card">
                <div className="card-header">
                    <h2>Novo Pedido</h2>
                    <p className="card-subtitle">Preencha os dados do pedido</p>
                </div>

                <form id="orderForm" className="order-form">
                    <div className="form-section">
                        <h3 className="section-title">Informações do Pedido</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label for="mesa">Número da Mesa *</label>
                                <input type="number" id="mesa" name="mesa" min="1" required placeholder="Ex: 5"/>
                            </div>
                            <div className="form-group">
                                <label htmlFor="cliente">Nome do Cliente *</label>
                                <input type="text" id="cliente" name="cliente" required placeholder="Ex: João Silva"/>
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <div className="section-header">
                            <h3 className="section-title">Itens do Pedido</h3>
                            <button type="button" className="btn btn-secondary" id="addItemBtn">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="12" y1="5" x2="12" y2="19"/>
                                    <line x1="5" y1="12" x2="19" y2="12"/>
                                </svg>
                                Adicionar Item
                            </button>
                        </div>

                        <div id="itemsList" className="items-list">

                        </div>

                        <div className="empty-state" id="emptyState">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                <circle cx="9" cy="21" r="1"/>
                                <circle cx="20" cy="21" r="1"/>
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                            </svg>
                            <p>Nenhum item adicionado</p>
                            <small>Clique em "Adicionar Item" para começar</small>
                        </div>
                    </div>

                    <div className="total-section">
                        <div className="total-row">
                            <span className="total-label">Total do Pedido:</span>
                            <span className="total-value" id="totalValue">R$ 0,00</span>
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn btn-outline" id="clearBtn">Limpar</button>
                        <button type="submit" className="btn btn-primary" id="submitBtn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                                <line x1="3" y1="6" x2="21" y2="6"/>
                                <path d="M16 10a4 4 0 0 1-8 0"/>
                            </svg>
                            Emitir Pedido
                        </button>
                    </div>
                </form>
            </div>

            <div className="card">
                <div className="card-header">
                    <h2>Pedidos Recentes</h2>
                    <p className="card-subtitle">Últimos pedidos emitidos</p>
                </div>
                <div id="recentOrders" className="recent-orders">
                    <div className="empty-state">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                            <polyline points="14 2 14 8 20 8"/>
                            <line x1="16" y1="13" x2="8" y2="13"/>
                            <line x1="16" y1="17" x2="8" y2="17"/>
                            <polyline points="10 9 9 9 8 9"/>
                        </svg>
                        <p>Nenhum pedido emitido ainda</p>
                    </div>
                </div>
            </div>
        </main>
        </div>
    )
}