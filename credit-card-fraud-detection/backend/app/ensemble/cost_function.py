import numpy as np

def calculate_cost(y_true, y_pred, cost_matrix=None):
    """
    Calculate the cost of misclassification.
    cost_matrix definition:
    [[True Negative, False Positive],
     [False Negative, True Positive]]
     
    We typically punish False Negatives (Fraud labelled as clean) more.
    """
    if cost_matrix is None:
        # Default cost matrix
        # FN cost = 100, FP cost = 1
        cost_matrix = {'FP': 1, 'FN': 100, 'TP': 0, 'TN': 0}
        
    y_true = np.array(y_true)
    y_pred = np.array(y_pred)
    
    fp = np.sum((y_pred == 1) & (y_true == 0))
    fn = np.sum((y_pred == 0) & (y_true == 1))
    
    total_cost = (fp * cost_matrix['FP']) + (fn * cost_matrix['FN'])
    return total_cost
