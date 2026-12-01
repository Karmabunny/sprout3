<?php

use PHPUnit\Framework\TestCase;
use Sprout\Helpers\AI\OpenAiApi;

class OpenAiChatConfigTest extends TestCase
{
    public function testChatCompletionTokenOptions(): void
    {
        $method = new ReflectionMethod(OpenAiApi::class, 'buildChatCompletionData');
        $method->setAccessible(true);
        $messages = [['role' => 'user', 'content' => 'Hello']];

        $legacy = $method->invoke(null, $messages, ['model' => 'gpt-4o', 'max_tokens' => 123]);
        self::assertSame(123, $legacy['max_tokens']);
        self::assertArrayNotHasKey('max_completion_tokens', $legacy);

        $reasoning = $method->invoke(null, $messages, ['model' => 'o3-mini', 'max_tokens' => 234]);
        self::assertSame(234, $reasoning['max_completion_tokens']);
        self::assertArrayNotHasKey('max_tokens', $reasoning);

        $default = $method->invoke(null, $messages, ['max_tokens' => 456]);
        self::assertSame('gpt-6-luna', $default['model']);
        self::assertSame(456, $default['max_completion_tokens']);
        self::assertArrayNotHasKey('max_tokens', $default);

        $luna = $method->invoke(null, $messages, [
            'model' => 'gpt-6-luna',
            'max_tokens' => 100,
            'max_completion_tokens' => 345,
            'reasoning_effort' => 'none',
            'response_format' => ['type' => 'json_object'],
        ]);
        self::assertSame(345, $luna['max_completion_tokens']);
        self::assertSame('none', $luna['reasoning_effort']);
        self::assertSame(['type' => 'json_object'], $luna['response_format']);
        self::assertArrayNotHasKey('max_tokens', $luna);
    }
}
