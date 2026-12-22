import api from "./axios";

export const getApplications = () => {
    return api.get("/applications");
};

export const createApplication = (data) => {
    return api.post("/applications", data);
};

export const updateApplication = (id, data) => {
    return api.put(`/applications/${id}`, data);
};

export const deleteApplication = (id) => {
    return api.delete(`/applications/${id}`);
};

