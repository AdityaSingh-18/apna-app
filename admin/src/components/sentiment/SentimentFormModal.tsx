import { useState } from "react";

import { Modal } from "@/components/ui/Modal";
import { FormInput } from "../ui/FormInput";
import { FormSelect } from "../ui/FormSelect";
import { ModalActions } from "../ui/ModalActions";

import type {
    SentimentFormModalState,
    SentimentOverview,
    SentimentTopic,
    SentimentType,
    TopicStatus,
} from "@/types/sentiment";

type SentimentFormModalProps = {
    modal: SentimentFormModalState;
    overview: SentimentOverview;
    onClose: () => void;
    onSaveOverview: (overview: SentimentOverview) => void;
    onSaveTopic: (topic: SentimentTopic) => void;
};

export const SentimentFormModal = ({
    modal,
    overview,
    onClose,
    onSaveOverview,
    onSaveTopic,
}: SentimentFormModalProps) => {
    if (!modal) return null;

    if (modal.type === "overview") {
        return (
            <Modal open title="Update Sentiment Overview" onClose={onClose}>
                <OverviewForm
                    overview={overview}
                    onClose={onClose}
                    onSave={onSaveOverview}
                />
            </Modal>
        );
    }

    return (
        <Modal
            open
            title={
                modal.mode === "add"
                    ? "Add Sentiment Topic"
                    : "Edit Sentiment Topic"
            }
            onClose={onClose}
        >
            <TopicForm
                topic={modal.topic}
                onClose={onClose}
                onSave={onSaveTopic}
            />
        </Modal>
    );
}

function OverviewForm({
    overview,
    onClose,
    onSave,
}: {
    overview: SentimentOverview;
    onClose: () => void;
    onSave: (overview: SentimentOverview) => void;
}) {
    const [form, setForm] = useState<SentimentOverview>(overview);

    return (
        <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <FormInput
                    label="Overall Mood"
                    value={String(form.overallMood)}
                    onChange={(value) =>
                        setForm({ ...form, overallMood: Number(value) || 0 })
                    }
                />
                
                <FormInput
                    label="Weekly Change"
                    value={String(form.weeklyChange)}
                    onChange={(value) =>
                        setForm({ ...form, weeklyChange: Number(value) || 0 })
                    }
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <FormInput
                    label="Positive"
                    value={String(form.positivePercentage)}
                    onChange={(value) =>
                        setForm({
                            ...form,
                            positivePercentage: Number(value) || 0,
                        })
                    }
                />

                <FormInput
                    label="Neutral"
                    value={String(form.neutralPercentage)}
                    onChange={(value) =>
                        setForm({
                            ...form,
                            neutralPercentage: Number(value) || 0,
                        })
                    }
                />

                <FormInput
                    label="Negative"
                    value={String(form.negativePercentage)}
                    onChange={(value) =>
                        setForm({
                            ...form,
                            negativePercentage: Number(value) || 0,
                        })
                    }
                />
            </div>

            <ModalActions onClose={onClose} onSave={() => onSave(form)} />
        </form>
    );
}

function TopicForm({
    topic,
    onClose,
    onSave,
}: {
    topic?: SentimentTopic;
    onClose: () => void;
    onSave: (topic: SentimentTopic) => void;
}) {
    const [form, setForm] = useState<SentimentTopic>(
        topic ?? {
            id: Date.now(),
            title: "",
            description: "",
            sentimentType: "Positive",
            percentage: 0,
            source: "",
            status: "Trending",
        },
    );

    return (
        <form className="space-y-4">
            <FormInput
                label="Title"
                value={form.title}
                onChange={(value) => setForm({ ...form, title: value })}
            />

            <FormInput
                label="Description"
                value={form.description}
                onChange={(value) => setForm({ ...form, description: value })}
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <FormSelect
                    label="Sentiment Type"
                    value={form.sentimentType}
                    options={["Positive", "Neutral", "Negative"]}
                    onChange={(value) =>
                        setForm({
                            ...form,
                            sentimentType: value as SentimentType,
                        })
                    }
                />
                <FormInput
                    label="Percentage"
                    value={String(form.percentage)}
                    onChange={(value) =>
                        setForm({ ...form, percentage: Number(value) || 0 })
                    }
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <FormInput
                    label="Source"
                    value={form.source}
                    onChange={(value) => setForm({ ...form, source: value })}
                />
                <FormSelect
                    label="Status"
                    value={form.status}
                    options={["Trending", "Inactive"]}
                    onChange={(value) =>
                        setForm({ ...form, status: value as TopicStatus })
                    }
                />
            </div>

            <ModalActions onClose={onClose} onSave={() => onSave(form)} />
        </form>
    );
}
