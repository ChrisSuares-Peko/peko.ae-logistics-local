import { Flex, Typography } from 'antd';
import { Content } from 'antd/es/layout/layout';

const InCityHome = () => {
    return (
        <Content className="px-0">
            <Flex vertical align="center" justify="center" className="min-h-[400px] gap-2">
                <Typography.Title level={4} className="!mb-0 text-center">
                    In City Logistics
                </Typography.Title>
                <Typography.Text className="text-zinc-500 text-center">
                    Coming Soon
                </Typography.Text>
            </Flex>
        </Content>
    );
};

export default InCityHome;
