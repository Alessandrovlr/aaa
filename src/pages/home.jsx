import { MainHome } from "../components/Main/Home"

export const Home = () => {
    return (
        <div>
            <MainHome/>

        <div className="modal" id="addItemModal">
        <div className="modal-overlay" id="modalOverlay"></div>
        <div className="modal-content">
            <div className="modal-header">
                <h3>Adicionar Item</h3>
                <button type="button" class="modal-close" id="modalClose">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>
            </div>
            <form id="addItemForm" className="modal-form">
                <div className="form-group">
                    <label for="itemNome">Nome do Item *</label>
                    <input type="text" id="itemNome" required placeholder="Ex: Pizza Margherita"/>
                </div>
                <div className="form-grid">
                    <div className="form-group">
                        <label for="itemQuantidade">Quantidade *</label>
                        <input type="number" id="itemQuantidade" min="1" value="1" required/>
                    </div>
                    <div className="form-group">
                        <label for="itemPreco">Preço Unitário (R$) *</label>
                        <input type="number" id="itemPreco" min="0" step="0.01" required placeholder="0,00"/>
                    </div>
                </div>
                <div className="modal-actions">
                    <button type="button" className="btn btn-outline" id="cancelItemBtn">Cancelar</button>
                    <button type="submit" className="btn btn-primary">Adicionar</button>
                </div>
            </form>
        </div>
    </div>
    <div id="toastContainer" className="toast-container"></div>

        <script src="https://unpkg.com/mqtt@5.3.4/dist/mqtt.min.js"></script>
        </div>
    )
}